import { exists, mapValues } from '../../runtime.ts';
export interface CreateVideoRequestAnswerResponseData {
  id: string;
  platformListingId: string;
  buyerUserId: string;
  sellerUserId: string;
  note?: string | null;
  /**
   * open | answered | declined
   */
  status: string;
  videoUrl?: string | null;
  sellerNote?: string | null;
  answeredAt?: Date | null;
  createdAt: Date;
}

export function CreateVideoRequestAnswerResponseDataFromJSON(json: any): CreateVideoRequestAnswerResponseData {
  return CreateVideoRequestAnswerResponseDataFromJSONTyped(json, false);
}

export function CreateVideoRequestAnswerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestAnswerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platformListingId': json['platformListingId'],
    'buyerUserId': json['buyerUserId'],
    'sellerUserId': json['sellerUserId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'status': json['status'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
    'answeredAt': !exists(json, 'answeredAt') ? undefined : (json['answeredAt'] === null ? null : new Date(json['answeredAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function CreateVideoRequestAnswerResponseDataToJSON(value?: CreateVideoRequestAnswerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platformListingId': value.platformListingId,
    'buyerUserId': value.buyerUserId,
    'sellerUserId': value.sellerUserId,
    'note': value.note,
    'status': value.status,
    'videoUrl': value.videoUrl,
    'sellerNote': value.sellerNote,
    'answeredAt': value.answeredAt === undefined ? undefined : (value.answeredAt === null ? null : value.answeredAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

