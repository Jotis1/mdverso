import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const updateSchema = z
	.object({
		name: z.string().min(1).optional(),
		slug: z
			.string()
			.min(1)
			.regex(/^[a-z0-9-]+$/)
			.optional(),
	})
	.refine((data) => Object.keys(data).length > 0, {
		message: "At least one field is required",
	});

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
	try {
		const { slug } = await params;

		const folder = await prisma.folder.findUnique({
			where: { slug },
			include: { posts: true },
		});

		if (!folder) {
			return NextResponse.json(
				{ error: "Folder not found" },
				{ status: 404 },
			);
		}

		return NextResponse.json({ data: folder });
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
		const data = updateSchema.parse(body);

		const folder = await prisma.folder.update({
			where: { slug },
			data,
		});

		return NextResponse.json({ data: folder });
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

		await prisma.folder.delete({ where: { slug } });

		return new NextResponse(null, { status: 204 });
	} catch {
		return NextResponse.json(
			{ error: "An unexpected error occurred" },
			{ status: 500 },
		);
	}
}
