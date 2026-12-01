import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionMakersItem {
  id: string;
  userId: string;
  seriesId?: string | null;
  status: string;
  rebateCentiCentsPerContract: number;
  note?: string | null;
  createdAt: string;
  approvedAt?: string | null;
}

export function ListVaultMarketPredictionMakersItemFromJSON(json: any): ListVaultMarketPredictionMakersItem {
  return ListVaultMarketPredictionMakersItemFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionMakersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionMakersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'seriesId': !exists(json, 'seriesId') ? undefined : json['seriesId'],
    'status': json['status'],
    'rebateCentiCentsPerContract': json['rebateCentiCentsPerContract'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'createdAt': json['createdAt'],
    'approvedAt': !exists(json, 'approvedAt') ? undefined : json['approvedAt'],
  };
}

export function ListVaultMarketPredictionMakersItemToJSON(value?: ListVaultMarketPredictionMakersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'seriesId': value.seriesId,
    'status': value.status,
    'rebateCentiCentsPerContract': value.rebateCentiCentsPerContract,
    'note': value.note,
    'createdAt': value.createdAt,
    'approvedAt': value.approvedAt,
  };
}

