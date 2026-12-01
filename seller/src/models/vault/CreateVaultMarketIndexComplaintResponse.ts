import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketIndexComplaintResponse {
  id: string;
  status: CreateVaultMarketIndexComplaintResponseStatusEnum;
  createdAt: string;
}

export enum CreateVaultMarketIndexComplaintResponseStatusEnum {
  Open = 'open',
  Closed = 'closed',
  Answered = 'answered'
}

export function CreateVaultMarketIndexComplaintResponseFromJSON(json: any): CreateVaultMarketIndexComplaintResponse {
  return CreateVaultMarketIndexComplaintResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketIndexComplaintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIndexComplaintResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function CreateVaultMarketIndexComplaintResponseToJSON(value?: CreateVaultMarketIndexComplaintResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

