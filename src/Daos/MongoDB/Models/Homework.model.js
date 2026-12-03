import { model, Schema } from "mongoose";

const HomeworkSchema = new Schema ({
    name_homework:{type:String, required:true},
    points:{type:Number, required:true},
    state:{type:String, default:'Pendiente', enum: ["Pendiente", "Finalizada"]}
});

export const HomeworkModel = model('homework', HomeworkSchema);
