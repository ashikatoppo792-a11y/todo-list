import mongoose from 'mongoose';
const { Schema } = mongoose;

const tasksSchema = new Schema({
  title: String, // String is shorthand for {type: String}
  description: String,
  status:String,

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref : 'Users',
    required:true
  },
  
  date: { type: Date, default: Date.now },
  });

  const Tasks = mongoose.model('Tasks',tasksSchema);


  export default Tasks;

