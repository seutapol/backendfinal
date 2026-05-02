const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Аты-жөні міндетті'],
      trim: true,
      minlength: [2, 'Аты-жөні кемінде 2 символ болуы керек'],
      maxlength: [100, 'Аты-жөні 100 символдан аспауы керек'],
    },
    email: {
      type: String,
      required: [true, 'Email міндетті'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email форматы дұрыс емес'],
    },
    password: {
      type: String,
      required: [true, 'Құпиясөз міндетті'],
      minlength: [6, 'Құпиясөз кемінде 6 символ болуы керек'],
      select: false, // Сұраныстарда автоматты түрде қайтармайды
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    savedOpportunities: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Opportunity',
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt автоматты
  }
);

// Сақтамас бұрын құпиясөзді хэштеу
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Құпиясөзді тексеру әдісі
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Жауапта құпиясөзді жасыру
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
