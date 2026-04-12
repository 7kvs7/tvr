import Post from "../models/Post.js";

class PostService {
    // Сервис получает данные, а не req/res
    async create(data) {
        const {author, title, content, picture} = data;
        const newPost = await Post.create({author, title, content, picture});
        return newPost;
    }

    async getAll() {
        const posts = await Post.find();
        return posts;
    }

    async getOne(id) {
        if (!id) {
            throw new Error('не указан ID');
        }
        const post = await Post.findById(id);
        return post;
    }

    async update(id, data) {
        if (!id) {
            throw new Error('id не указан');
        }
        const updatedPost = await Post.findByIdAndUpdate(id, data, {new: true});
        return updatedPost;
    }

    async delete(id) {
        if (!id) {
            throw new Error('id не указан');
        }
        const deletedPost = await Post.findByIdAndDelete(id);
        return deletedPost;
    }
}

export default new PostService();