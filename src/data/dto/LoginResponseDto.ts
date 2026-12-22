export interface UserDto {
  id: number;
  name: string;
  email: string;
}

export interface LoginResponseDto {
  token: string;
  user: UserDto;
}
