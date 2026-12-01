import { exists, mapValues } from '../../runtime.ts';
export interface CreateLoyaltyProgramMemberPointRequest {
  points: number;
}

export function CreateLoyaltyProgramMemberPointRequestFromJSON(json: any): CreateLoyaltyProgramMemberPointRequest {
  return CreateLoyaltyProgramMemberPointRequestFromJSONTyped(json, false);
}

export function CreateLoyaltyProgramMemberPointRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramMemberPointRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'points': json['points'],
  };
}

export function CreateLoyaltyProgramMemberPointRequestToJSON(value?: CreateLoyaltyProgramMemberPointRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'points': value.points,
  };
}

