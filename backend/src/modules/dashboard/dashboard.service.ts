import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { LearningPathsService } from '../learning-paths/learning-paths.service';
import { CoursesService } from '../courses/courses.service';
import { ProgressService } from '../progress/progress.service';

@Injectable()
export class DashboardService {
  constructor(
    private usersService: UsersService,
    private learningPathsService: LearningPathsService,
    private coursesService: CoursesService,
    private progressService: ProgressService,
  ) {}

  async getDashboard(userId: number) {
    const user = await this.usersService.findOne(userId);
    const learningPath = user.roleId
      ? await this.learningPathsService.findByRole(user.roleId)
      : null;
    const enrolledCourses = await this.coursesService.getMyCourses(userId);
    const progress = await this.progressService.getMyProgress(userId);
    const recentActivity = await this.progressService.getHistory(userId);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      role: user.role,
      department: user.department,
      learningPath,
      enrolledCourses,
      recentActivity: recentActivity.slice(0, 5),
      progress: {
        overallPercentage: progress.totalCourses > 0
          ? Math.round((progress.completedCourses / progress.totalCourses) * 100)
          : 0,
        completedCourses: progress.completedCourses,
        inProgressCourses: progress.inProgressCourses,
      },
    };
  }
}

