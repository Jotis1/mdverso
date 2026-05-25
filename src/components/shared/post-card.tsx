"use client";

import { Clock } from "@untitledui/icons";
import Link from "next/link";
import { timeAgo } from "@/utils/time-ago";
import { BadgeWithIcon } from "../base/badges/badges";
import { Tag, TagGroup, TagList } from "../base/tags/tags";

export interface PostCardProps {
	title: string;
	summary: string;
	slug: string;
	updatedAt: Date;
}

export function PostCard({ title, summary, slug, updatedAt }: PostCardProps) {
	return (
		<Link
			href={slug}
			className="max-w-xs w-full p-4 flex flex-col gap-3 bg-primary_alt border border-secondary rounded-xl drop-shadow-xs"
		>
			<TagGroup label="tags" size="sm">
				<TagList className="flex">
					<Tag className="font-mono">{slug}.md</Tag>
				</TagList>
			</TagGroup>
			<div className="flex flex-col gap-1.5">
				<p className="font-medium text-primary">{title}</p>
				<p className="text-sm line-clamp-2">{summary}</p>
			</div>
			<BadgeWithIcon iconLeading={Clock} size="sm">
				{timeAgo(updatedAt)}
			</BadgeWithIcon>
		</Link>
	);
}
