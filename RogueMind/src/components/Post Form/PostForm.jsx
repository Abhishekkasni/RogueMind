import React, { useCallback,useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select } from "../index";
import databaseService from "../../appwrite/config";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post.title || "Your Title Here",
        slug: post.slug || "Your-Slug-Here",
        content: post.content || "Write your content here...",
        status: post.status || "active",
        // featuredImage: post.featuredImage || ""
      },
    });
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
    if (post) {
      const file = data.image[0]
        ? databaseService.updateFile(data.image[0])
        : null;

      if (file) {
        databaseService.deleteFile(post.featuredImage);
      }

      const updatedPost = await databaseService.updateBlogPost(post.$id, {
        ...data,
        featuredImage: file ? file.$id : undefined,
      });

      if (updatedPost) {
        navigate(`/posts/${updatedPost.$id}`);
      } else {
        const file = databaseService.uploadFile(data.image[0]);
        if (file) {
          const fileId = file.$id;
          data.featuredImage = fileId;
          const newPost = await databaseService.createBlogPost({
            ...data,
            userId: userData.$id,
          });
          if (newPost) {
            navigate(`/posts/${newPost.$id}`);
          }
        }
      }
    }
  };

  const slugTransform = useCallback((value) => {
    if (!value && typeof value === "string")
    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-zA-Z\d\s]+/g, "-")
      .replace(/\s/g, "-");
  },[]);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setValue, slugTransform]);


  return <div>PostForm</div>;
}

export default PostForm;
