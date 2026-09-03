import HelloWorld, { meta as helloWorldMeta } from './helloWorld.mdx'
import LunarlyAnylitics, { meta as lunarlyMeta } from './LunarlyAnylitics.mdx'
import SpiritualReflection, { meta as spiritualMeta } from './SpritualReflection.mdx'
import AcademicReflection, { meta as academicMeta } from './AcademicReflection.mdx'
import CoCorriculars, { meta as coCurricularMeta } from './CoCorriculars.mdx'
import RelatedActivites, { meta as relatedMeta } from './RelatedActivities.mdx'
import AssignmentArtifacts, { meta as assignmentMeta } from './AssignmentArtifacts.mdx'
import roadImage from './photos/patrick-tomasso-5hvn-2WW6rY-unsplash.jpg'
import salthand from './photos/saltHand.png'

const posts = () => {
    return [
        {
            ...helloWorldMeta,
            post: HelloWorld,
            image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
        },
        {
            ...assignmentMeta,
            post: AssignmentArtifacts,
            image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
        },
        {
            ...relatedMeta,
            post: RelatedActivites,
            image: salthand,
        },
        {
            ...coCurricularMeta,
            post: CoCorriculars,
            image: "https://images.unsplash.com/photo-1500304624028-5b2641868ade?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2071&q=80",
        },
        {
            ...academicMeta,
            post: AcademicReflection,
            image: roadImage,
        },
        {
            ...spiritualMeta,
            post: SpiritualReflection,
            image: "https://images.unsplash.com/photo-1473221326025-9183b464bb7e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80",
        },
        {
            ...lunarlyMeta,
            post: LunarlyAnylitics,
            image: "https://images.unsplash.com/photo-1500304624028-5b2641868ade?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2071&q=80",
        },
    ];
}

const Posts = posts()

export const publishedPosts = Posts.filter((post) => post.published !== false)

export default Posts;
