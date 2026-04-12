import PostService from "../services/PostService.js";

class PostController {
    async create(req, res) {
        try {
            const newPost = await PostService.create(req.body);
            res.json(newPost);
        } catch(e) {
            res.status(500).json(e);
        }
    }

    async getAll(req, res) {
        try {
            const posts = await PostService.getAll();
            return res.json(posts);
        } catch (e) {
            res.status(500).json(e);
        }
    }

    async getOne(req, res) {
        try {
            const {id} = req.params;
            if (!id) {
                return res.status(400).json({message: 'id не указан'});
            }
            const post = await PostService.getOne(id);
            if (!post) {
                return res.status(404).json({message: 'Пост не найден'});
            }
            return res.json(post);
        } catch (e) {
            res.status(500).json(e);
        }
    }

    async update(req, res) {
        try {
            const {id} = req.params;
            if (!id) {
                return res.status(400).json({message: 'id не указан'});
            }
            const updatedPost = await PostService.update(id, req.body);
            if (!updatedPost) {
                return res.status(404).json({message: 'Пост не найден'});
            }
            return res.json(updatedPost);
        } catch (e) {
            res.status(500).json(e);
        }
    }

    async delete(req, res) {
        try {
            const {id} = req.params;
            if (!id) {
                return res.status(400).json({message: 'id не указан'});
            }
            const deletedPost = await PostService.delete(id);
            if (!deletedPost) {
                return res.status(404).json({message: 'Пост не найден'});
            }
            return res.json(deletedPost);
        } catch (e) {
            res.status(500).json(e);
        }
    }
}

export default new PostController();