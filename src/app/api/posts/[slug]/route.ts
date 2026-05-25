import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const updateSchema = z
	.object({
		title: z.string().min(1).optional(),
		summary: z.string().min(1).optional(),
		content: z.string().min(1).optional(),
		slug: z
			.string()
			.min(1)
			.regex(/^[a-z0-9-]+$/)
			.optional(),
		folderSlug: z.string().min(1).optional(),
	})
	.refine((data) => Object.keys(data).length > 0, {
		message: "At least one field is required",
	});

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
	try {
		const { slug } = await params;

		const post = await prisma.post.findUnique({
			where: { slug },
			include: { folder: true },
		});

		if (!post) {
			return NextResponse.json(
				{ error: "Post not found" },
				{ status: 404 },
			);
		}

		return NextResponse.json({ data: post });
	} catch {
		return NextResponse.json(
			{ error: "An unexpected error occurred" },
			{ status: 500 },
		);
	}
}

export async function PATCH(request: NextRequest, { params }: Params) {
	try {
		const { slug } = await params;
		const body = await request.json();
		const { folderSlug, ...rest } = updateSchema.parse(body);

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

		const post = await prisma.post.update({
			where: { slug },
			data: { ...rest, ...(folderId && { folderId }) },
		});

		return NextResponse.json({ data: post });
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

export async function DELETE(_request: NextRequest, { params }: Params) {
	try {
		const { slug } = await params;

		await prisma.post.delete({ where: { slug } });

		return new NextResponse(null, { status: 204 });
	} catch {
		return NextResponse.json(
			{ error: "An unexpected error occurred" },
			{ status: 500 },
		);
	}
}
