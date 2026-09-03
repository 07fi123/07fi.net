import { h } from "preact";
import style from "./style.module.scss";
import { MDXProvider } from "@mdx-js/preact";
import Posts, { publishedPosts } from "./posts";
import Header from "./Header";
import { Link } from "preact-router";

const components = {
  em: (props) => <i {...props} />,
};

const MapPosts = () => {
  return publishedPosts.map(post =>  (
    <div id={post.slug} key={post.slug}>
      <Link class={style.cardLink} id={post.slug} href={"/blog/"+post.slug}>
        <div class={style.card} style={{backgroundImage:'url('+post.image+')'}}>
          <div class={style.whiteGradent}>
            <h1 class={style.cardTitles}>{post.title}</h1>
          </div>
        </div>
      </Link>
    </div>
    )
  );
};

const Blog = () => {
  return (
    <>
    <div class={style.blog}>
       <div class={style.blogTitle}>
         <h1>Austin's Blog</h1>
         <h3><i>Notes, when I have them.</i></h3>
        </div>
      <div class={style.grid}>
        <MapPosts/>
      </div>
    </div>
    </>
  )
}

const findPost = (urlPeram) => {
  return Posts.find(({slug})=> slug === urlPeram);
}

const BlogPost = (props) => {
  const found = findPost(props.slug);
  if (!found) {
    return (
      <div class={style.blog}>
        <div class={style.blogTitle}>
          <h1>Post not found</h1>
          <h3>
            That slug isn't in the catalog.{" "}
            <Link href="/blog">Back to the blog</Link>.
          </h3>
        </div>
      </div>
    );
  }
  return (
    <div class={style.blog}>
      <MDXProvider components={components}>
        <BlogMarkup title={found.title} image={found.image} postHardlink={"/blog/"+props.slug} post={found.post} />
      </MDXProvider>
    </div>
  );
};

const BlogMarkup = (props) => {
  const Post = props.post;
  return (
    <>
    <Header image={props.image} title={props.title}/>
    <div class={style.post + " " + style["markdown-body"]}>
      <Post />
    </div>
    </>
  );
};

export {Blog, BlogPost};
