import React from "react";
import Image from "next/image";
import Link from "next/link";
import HorizontalBar from "./HorizontalBar";
import UserIcon from "../icons/UserIcon";
import FileIcon from "../icons/FileIcon";
import { urlFor } from "@/sanity/lib/image";
import fallbackPhoto from "@/public/images/image.png";
import { BlogPost } from "@/lib/types";
import ArrowIcon from "../icons/ArrowIcon";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  const imageUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(850).height(1078).url()
    : fallbackPhoto;

  return (
    <div className="w-[425px] h-[539px]">
      <div className="group relative w-full h-full rounded-card border border-[#DFDFDF] overflow-hidden shadow-[0px_4.32px_19.82px_0px_#00000007,0px_14.52px_66.56px_0px_#0000000B,0px_65px_250px_0px_#00000012] transition-colors duration-300 hover:border-[#70B916]">
        <Image
          src={imageUrl}
          alt={post.mainImage?.alt || post.title}
          fill
          className="object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.1)_20.96%,#FFFFFF_88.5%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.6)_20.96%,#FFFFFF_40%)] opacity-0 transition-opacity duration-300 group-hover:opacity-10" />

        <div className="absolute right-10">
          <HorizontalBar publishedAt={post.publishedAt} />
        </div>

        <div className="absolute bottom-7 left-7 pr-7">
          <div className="flex flex-col gap-4">
            <div className="flex gap-[23px]">
              <p className="flex gap-2 font-[400] text-[14px] text-dark-gray">
                <span>
                  <FileIcon />
                </span>
                {post.category}
              </p>
              <p className="flex gap-2 font-[400] text-[14px] text-dark-gray">
                <span>
                  <UserIcon />
                </span>
                By {post.author}
              </p>
            </div>

            <p className="text-main font-[600] text-[20px] line-clamp-2">
              {post.title}
            </p>

            <Link
              href={`/blog/${post.slug}`}
              className="group/link text-primary font-[600] text-[16px] gap-1 flex items-center"
            >
              Read More
              <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                <ArrowIcon />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
