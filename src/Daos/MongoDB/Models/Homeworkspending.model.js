import { model, Schema } from "mongoose";

const HomeworkPendingSchema = new Schema ({
    date:{type:Date, require:true},
    state:{type:String, enum: ["Pendiente", "Finalizada"]},
    HomeWorks:[
        {
            type: Schema.Types.ObjectId,
            ref:'homeworks',
            default:[]
        }
    ],
    User:[
        {
            type: Schema.Types.ObjectId,
            ref:'Users',
            default:[]
        }
    ]
});

export const HomeworkPendingModel = model('homeworkpending', HomeworkPendingSchema);