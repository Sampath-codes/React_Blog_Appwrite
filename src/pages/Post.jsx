import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userid === userData.id : false;
    const imageId = post?.featured_image || post?.featuredImage;

    useEffect(() => {
        if (slug) {
                appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            }).catch(() => navigate("/"));
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost({slug: post.$id}).then((status) => {
            if (status) {
                if (imageId) appwriteService.deleteFile(imageId);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-8">
            <Container>
                <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                    {imageId ? (
                        <img
                            src={appwriteService.getFileView(imageId)}
                            alt={post.title}
                            className="max-h-[520px] w-full object-contain rounded-xl"
                        />
                    ) : (
                        <div className="w-full py-10 text-center text-gray-500">
                            No image available
                        </div>
                    )}

                    {isAuthor && (
                        <div className="absolute right-6 top-6">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-green-500" className="mr-3">
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-red-500" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}
                </div>
                <div className="w-full mb-6">
                    <h1 className="text-2xl font-bold">{post.title}</h1>
                </div>
                <div className="browser-css text-left text-base leading-7">
                    {parse(post.content)}
                    </div>
            </Container>
        </div>
    ) : null;
}
