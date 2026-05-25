import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const getAllSchema = z.object({
	limit: z.coerce.number().min(1).max(100).default(10),
	page: z.coerce.number().min(1).default(1),
	folderSlug: z.string().optional(),
});

const createSchema = z.object({
	title: z.string().min(1),
	summary: z.string().min(1),
	content: z.string().min(1),
	slug: z
		.string()
		.min(1)
		.regex(/^[a-z0-9-]+$/),
	folderSlug: z.string().min(1).optional(),
});

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams;

		const { limit, page, folderSlug } = getAllSchema.parse({
			limit: searchParams.get("limit") ?? undefined,
			page: searchParams.get("page") ?? undefined,
			folderSlug: searchParams.get("folderSlug") ?? undefined,
		});

		const where = folderSlug ? { folder: { slug: folderSlug } } : undefined;

		const [posts, total] = await prisma.$transaction([
			prisma.post.findMany({
				where,
				take: limit,
				skip: (page - 1) * limit,
				include: { folder: true },
			}),
			prisma.post.count({ where }),
		]);

		return NextResponse.json({
			data: posts,
			pagination: {
				total,
				totalPages: Math.ceil(total / limit),
				page,
				limit,
				hasNextPage: page < Math.ceil(total / limit),
				hasPrevPage: page > 1,
			},
		});
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{ error: "Invalid parameters", details: error.issues },
				{ status: 400 },
			);
		}

		return NextResponse.json(
			{ error: "An unexpected error occurred" },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const { folderSlug, ...rest } = createSchema.parse(body);

		let folderId: string | undefined;

		if (folderSlug) {
			const folder = await prisma.folder.findUnique({
				where: { slug: folderSlug },
			});

			if (!folder) {
				return NextResponse.json(
					{ error: "Folder not found" },
					{ status: 404 },
				);
			}

			folderId = folder.id;
		}

		console.log({ folderId, rest });

		const post = await prisma.post.create({
			data: {
				...rest,
				...(folderId && { folderId }),
			},
		});

		return NextResponse.json({ data: post }, { status: 201 });
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{ error: "Invalid body", details: error.issues },
				{ status: 400 },
			);
		}

		console.error(error);

		return NextResponse.json(
			{ error: "An unexpected error occurred" },
			{ status: 500 },
		);
	}
}
