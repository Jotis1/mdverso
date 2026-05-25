import { PostCard, type PostCardProps } from "@/components/shared/post-card";

const posts: PostCardProps[] = [
	{
		title: "Arquitectura de Sistema",
		summary:
			"Documento de referencia para el diseño técnico del sistema distribuido. Última actualización: mayo 2025.",
		slug: "arquitectura-sistema",
		updatedAt: new Date(Date.now() - 5 * 60_000),
	},
];

export default function Home() {
	return (
		<div className="p-10">
			{posts.map((post) => (
				<PostCard
					key={"test"}
					title={post.title}
					summary={post.summary}
					slug={post.slug}
					updatedAt={post.updatedAt}
				/>
			))}
		</div>
	);
}
