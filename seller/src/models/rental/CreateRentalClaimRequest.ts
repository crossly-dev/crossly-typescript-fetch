import { exists, mapValues } from '../../runtime.ts';
export interface CreateRentalClaimRequest {
  cents: number;
  note: string;
  photos?: Array<string>;
}

export function CreateRentalClaimRequestFromJSON(json: any): CreateRentalClaimRequest {
  return CreateRentalClaimRequestFromJSONTyped(json, false);
}

export function CreateRentalClaimRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalClaimRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'note': json['note'],
    'photos': !exists(json, 'photos') ? undefined : json['photos'],
  };
}

export function CreateRentalClaimRequestToJSON(value?: CreateRentalClaimRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'note': value.note,
    'photos': value.photos,
  };
}

