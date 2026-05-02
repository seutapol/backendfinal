const mongoose = require('mongoose');

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Тақырып міндетті'],
      trim: true,
      maxlength: [200, 'Тақырып 200 символдан аспауы керек'],
    },
    organization: {
      type: String,
      required: [true, 'Ұйым атауы міндетті'],
      trim: true,
    },
    deadline: {
      type: Date,
      required: [true, 'Дедлайн міндетті'],
    },
    amount: {
      type: String,
      required: [true, 'Сома міндетті'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Ел міндетті'],
      trim: true,
    },
    eligibility: {
      type: String,
      required: [true, 'Талаптар міндетті'],
    },
    description: {
      type: String,
      required: [true, 'Сипаттама міндетті'],
      maxlength: [5000, 'Сипаттама 5000 символдан аспауы керек'],
    },
    type: {
      type: String,
      enum: {
        values: ['grant', 'scholarship', 'competition'],
        message: 'Түрі: grant, scholarship немесе competition болуы керек',
      },
      required: [true, 'Түрі міндетті'],
    },
    category: {
      type: String,
      required: [true, 'Санат міндетті'],
      trim: true,
    },
    fieldOfStudy: {
      type: String,
      required: [true, 'Оқу саласы міндетті'],
    },
    degreeLevel: {
      type: String,
      trim: true,
    },
    website: {
      type: String,
      required: [true, 'Веб-сайт сілтемесі міндетті'],
      match: [/^https?:\/\/.+/, 'Сілтеме форматы дұрыс емес'],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Мәтіндік іздеу индексі
opportunitySchema.index({
  title: 'text',
  description: 'text',
  organization: 'text',
});

// Сүзгілеу үшін индекстер
opportunitySchema.index({ type: 1 });
opportunitySchema.index({ country: 1 });
opportunitySchema.index({ fieldOfStudy: 1 });
opportunitySchema.index({ deadline: 1 });
opportunitySchema.index({ featured: 1 });

module.exports = mongoose.model('Opportunity', opportunitySchema);
