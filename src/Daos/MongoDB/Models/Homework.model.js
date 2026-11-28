import { model, Schema } from "mongoose";

const HomeworkSchema = new Schema ({
    name_homework:{type:String, required:true},
    state:{type:String, default:'Pendiente', enum: ["Pendiente", "Finalizada"]},
    points:{type:Number, required:true},
    date:{type:Date, required:true},
    name_user:{type:String, default:""},

});

export const HomeworkModel = model('homework', HomeworkSchema);
