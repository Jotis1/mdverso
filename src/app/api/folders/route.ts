import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const getAllSchema = z.object({
	limit: z.coerce.number().min(1).max(100).default(10),
	page: z.coerce.number().min(1).default(1),
});

const createSchema = z.object({
	name: z.string().min(1),
	slug: z
		.string()
		.min(1)
		.regex(
			/^[a-z0-9-]+$/,
			"Slug must be lowercase alphanumeric with hyphens",
		),
});

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams;

		const { limit, page } = getAllSchema.parse({
			limit: searchParams.get("limit") ?? undefined,
			page: searchParams.get("page") ?? undefined,
		});

		const [folders, total] = await prisma.$transaction([
			prisma.folder.findMany({
				take: limit,
				skip: (page - 1) * limit,
			}),
			prisma.folder.count(),
		]);

		return NextResponse.json({
			data: folders,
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
		const { name, slug } = createSchema.parse(body);

		const folder = await prisma.folder.create({
			data: { name, slug },
		});

		return NextResponse.json({ data: folder }, { status: 201 });
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{ error: "Invalid body", details: error.issues },
				{ status: 400 },
			);
		}

		return NextResponse.json(
			{ error: "An unexpected error occurred" },
			{ status: 500 },
		);
	}
}
