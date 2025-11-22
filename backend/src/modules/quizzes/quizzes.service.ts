import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Quiz } from '../../entities/quiz.entity';
import { Question } from '../../entities/question.entity';
import { QuizAttempt } from '../../entities/quiz-attempt.entity';

@Injectable()
export class QuizzesService {
  constructor(
    @InjectRepository(Quiz)
    private quizzesRepository: Repository<Quiz>,
    @InjectRepository(Question)
    private questionsRepository: Repository<Question>,
    @InjectRepository(QuizAttempt)
    private attemptsRepository: Repository<QuizAttempt>,
  ) {}

  async findOne(id: number): Promise<Quiz> {
    return this.quizzesRepository.findOne({
      where: { id },
      relations: ['questions'],
    });
  }

  async create(quizData: Partial<Quiz>): Promise<Quiz> {
    const quiz = this.quizzesRepository.create(quizData);
    return this.quizzesRepository.save(quiz);
  }

  async submitAttempt(
    userId: number,
    quizId: number,
    answers: Record<string, any>,
  ): Promise<QuizAttempt> {
    const quiz = await this.findOne(quizId);
    const questions = quiz.questions;

    let score = 0;
    let totalPoints = 0;

    for (const question of questions) {
      totalPoints += question.points;
      const userAnswer = answers[question.id.toString()];
      let isCorrect = false;

      if (question.questionType === 'multiple_choice') {
        const correctOption = question.options.find((opt: any) => opt.isCorrect);
        isCorrect = userAnswer === correctOption?.text;
      } else if (question.questionType === 'true_false') {
        isCorrect = userAnswer === question.correctAnswer;
      } else if (question.questionType === 'short_answer') {
        isCorrect = userAnswer?.toLowerCase() === question.correctAnswer?.toLowerCase();
      }

      if (isCorrect) {
        score += question.points;
      }
    }

    const percentage = Math.round((score / totalPoints) * 100);
    const passed = percentage >= quiz.passingScore;

    const attempt = this.attemptsRepository.create({
      userId,
      quizId,
      score,
      percentage,
      passed,
      answers,
      completedAt: new Date(),
    });

    return this.attemptsRepository.save(attempt);
  }
}

