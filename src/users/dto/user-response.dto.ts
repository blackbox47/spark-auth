import { Role } from '@prisma/client';

export class UserResponseDto {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}
