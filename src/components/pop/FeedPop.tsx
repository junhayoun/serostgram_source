import React from "react";
import StoryList from "@/components/feed/StoryList";
import FeedDetail from "@/components/feed/FeedDetail";
import type { Post } from "@/types/post";

type FeedPopProps = {
  post: Post;
};

const FeedPop = ({ post }: FeedPopProps) => {
  return (
    <div className="second_container">
      <div className="main_section">
        <div className="posts_container">
          <div className="posts">
            <FeedDetail post={post} />
          </div>
        </div>
      </div>
      {/* followers_container 끝 */}
    </div>
  );
};

export default FeedPop;
