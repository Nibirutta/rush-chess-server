import { IsBoolean, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class InviteResponseDTO {
  @IsNotEmpty()
  @IsUUID()
  inviteID: string;

  @IsNotEmpty()
  @IsBoolean()
  accepted: boolean;
}

export class CancelInviteDTO {
  @IsNotEmpty()
  @IsUUID()
  inviteID: string;
}

export class SendInviteDTO {
  @IsNotEmpty()
  @IsString()
  opponentID: string;
}
