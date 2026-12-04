import { HomeworkPendingModel } from './Models/Homeworkspending.model.js'

export default class homeworkMongoDB {
    async getAll() {
        try {
            const response = await HomeworkPendingModel.find({});
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async getAllPending() {
        try {
            const response = await HomeworkPendingModel.find({ state: { $eq: "Pendiente" } });
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async getAllFinish() {
        try {
            const response = await HomeworkPendingModel.find({ state: { $eq: "Finalizada" } });
            return response;
        } catch (error) {
            console.log(error);
        }
    }


    async getAllUnassigned() {
        try {
            const response = await HomeworkPendingModel.find({ state: { $eq: "Sin asignar" } });
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async getByID(Id) {
        try {
            const response = await HomeworkPendingModel.findById(Id);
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