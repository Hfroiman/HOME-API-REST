import { model, Schema } from "mongoose";

const HomeworkPendingSchema = new Schema ({
    date:{type:Date, default:Date.now},
    state:{type:String, default:'Pendiente', enum: ["Pendiente", "Finalizada"]},
    HomeWorks:[
        {
            type:Schema.Types.ObjectId,
            ref:'homework',
            default:[]
        }
    ],
    User:[
        {
            type:Schema.Types.ObjectId,
            ref:'Users',
            default:[]
        }
    ]
});

export const HomeworkPendingModel = model('homework', HomeworkPendingSchema);