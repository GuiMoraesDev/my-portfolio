import { LINKEDIN_URL } from "./socialMedia";

type Post = { id: string; href: string; publishedAt?: string };

const LINKEDIN_POSTS_URL = `${LINKEDIN_URL}/recent-activity/all/`;

export const POSTS: Post[] = [
  { id: "atomic-design", href: LINKEDIN_POSTS_URL },
  { id: "composition", href: LINKEDIN_POSTS_URL },
  { id: "pipeline", href: LINKEDIN_POSTS_URL },
];

type NewPostOptions = { publishedAt?: string; since: string | null };

export const isNewPost = ({ publishedAt, since }: NewPostOptions) =>
  !!publishedAt && !!since && new Date(publishedAt) > new Date(since);

export const countNewPosts = (since: string | null) =>
  POSTS.filter(({ publishedAt }) => isNewPost({ publishedAt, since })).length;
