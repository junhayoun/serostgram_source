import React from "react";
import PostCardProfile from "./PostCardProfile";
import { Post } from "@/types/post";
type FeedProps = {
  post: Post;
};

const FeedDetail = ({ post }: FeedProps) => {
  return (
    <PostCardProfile
      id={post.id}
      avatar={post.avatar}
      username={post.username}
      timeMinutes={post.timeMinutes}
      image={post.image}
      likes={post.likes}
      description={post.description}
      commentsCount={post.commentsCount}
      swiper={post.swiper}
    />
  );
};

export default FeedDetail;
