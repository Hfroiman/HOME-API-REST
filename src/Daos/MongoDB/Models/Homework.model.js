import { model, Schema } from "mongoose";

const HomeworkSchema = new Schema ({
    name_homework:{type:String, required:true},
    points:{type:Number, required:true}
});

export const HomeworkModel = model('homeworks', HomeworkSchema);