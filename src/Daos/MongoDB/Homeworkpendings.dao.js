import { HomeworkPendingModel } from './Models/Homeworkspending.model.js'

export default class homeworkMongoDB {
    async getAll() {
        try {
            const response = await HomeworkPendingModel.find({}).populate("HomeWorks").populate("User");
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async getAllPending() {
        try {
            const response = await HomeworkPendingModel.find({ state: {$ne: "Finalizada"} }).populate("HomeWorks").populate("User");
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async getAllFinish() {
        try {
            const response = await HomeworkPendingModel.find({ state: { $eq: "Finalizada" } }).populate("HomeWorks").populate("User");
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async getByID(Id) {
        try {
            const response = await HomeworkPendingModel.findById(Id).populate("HomeWorks").populate("User");
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async create(obj) {
        try {
            const response = await HomeworkPendingModel.create(obj);
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async Update(Id, obj) {
        try {
            const response = await HomeworkPendingModel.findByIdAndUpdate(Id, obj, { new: true });
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async Delete(Id) {
        try {
            const response = await HomeworkPendingModel.findByIdAndDelete(Id);
            return response;
        } catch (error) {
            console.log(error);
        }
    }
}