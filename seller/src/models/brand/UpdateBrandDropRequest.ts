import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBrandDropRequest {
  name?: string;
  description?: string | null;
  coverImageUrl?: string | null;
  dropAt?: string;
  buyerApiEnabled?: boolean;
  perCustomerLimit?: number | null;
  previewFrom?: string | null;
  endsAt?: string | null;
  status?: UpdateBrandDropRequestStatusEnum;
}

export enum UpdateBrandDropRequestStatusEnum {
  Draft = 'draft',
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  PendingReview = 'pending_review'
}

export function UpdateBrandDropRequestFromJSON(json: any): UpdateBrandDropRequest {
  return UpdateBrandDropRequestFromJSONTyped(json, false);
}

export function UpdateBrandDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandDropRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'dropAt': !exists(json, 'dropAt') ? undefined : json['dropAt'],
    'buyerApiEnabled': !exists(json, 'buyerApiEnabled') ? undefined : json['buyerApiEnabled'],
    'perCustomerLimit': !exists(json, 'perCustomerLimit') ? undefined : json['perCustomerLimit'],
    'previewFrom': !exists(json, 'previewFrom') ? undefined : json['previewFrom'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function UpdateBrandDropRequestToJSON(value?: UpdateBrandDropRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'dropAt': value.dropAt,
    'buyerApiEnabled': value.buyerApiEnabled,
    'perCustomerLimit': value.perCustomerLimit,
    'previewFrom': value.previewFrom,
    'endsAt': value.endsAt,
    'status': value.status,
  };
}

