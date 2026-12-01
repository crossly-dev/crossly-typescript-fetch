import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldInteractiveDesignResponseDataValidation,
  GetWorldInteractiveDesignResponseDataValidationFromJSON,
  GetWorldInteractiveDesignResponseDataValidationFromJSONTyped,
  GetWorldInteractiveDesignResponseDataValidationToJSON,
} from './GetWorldInteractiveDesignResponseDataValidation.ts';
import {
  GetWorldInteractiveDesignResponseDataVersions,
  GetWorldInteractiveDesignResponseDataVersionsFromJSON,
  GetWorldInteractiveDesignResponseDataVersionsFromJSONTyped,
  GetWorldInteractiveDesignResponseDataVersionsToJSON,
} from './GetWorldInteractiveDesignResponseDataVersions.ts';

export interface GetWorldInteractiveDesignResponseData {
  draftSource: string;
  validation: GetWorldInteractiveDesignResponseDataValidation;
  versions: Array<GetWorldInteractiveDesignResponseDataVersions>;
  id: string;
  handle: string;
  name: string;
  description?: string | null;
  footprint: string;
  tint: string;
  priceBaseUnits: string;
  maxSupply?: number | null;
  model: string;
  decorValue: string;
  cosmeticId?: string | null;
  liveVersion?: number | null;
  withdrawnReason?: string | null;
  archivedAt?: Date | null;
  draftUpdatedAt: Date;
  createdAt: Date;
}

export function GetWorldInteractiveDesignResponseDataFromJSON(json: any): GetWorldInteractiveDesignResponseData {
  return GetWorldInteractiveDesignResponseDataFromJSONTyped(json, false);
}

export function GetWorldInteractiveDesignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'draftSource': json['draftSource'],
    'validation': GetWorldInteractiveDesignResponseDataValidationFromJSON(json['validation']),
    'versions': ((json['versions'] as Array<any>).map(GetWorldInteractiveDesignResponseDataVersionsFromJSON)),
    'id': json['id'],
    'handle': json['handle'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'footprint': json['footprint'],
    'tint': json['tint'],
    'priceBaseUnits': json['priceBaseUnits'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'model': json['model'],
    'decorValue': json['decorValue'],
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
    'liveVersion': !exists(json, 'liveVersion') ? undefined : json['liveVersion'],
    'withdrawnReason': !exists(json, 'withdrawnReason') ? undefined : json['withdrawnReason'],
    'archivedAt': !exists(json, 'archivedAt') ? undefined : (json['archivedAt'] === null ? null : new Date(json['archivedAt'])),
    'draftUpdatedAt': (new Date(json['draftUpdatedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetWorldInteractiveDesignResponseDataToJSON(value?: GetWorldInteractiveDesignResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'draftSource': value.draftSource,
    'validation': GetWorldInteractiveDesignResponseDataValidationToJSON(value.validation),
    'versions': ((value.versions as Array<any>).map(GetWorldInteractiveDesignResponseDataVersionsToJSON)),
    'id': value.id,
    'handle': value.handle,
    'name': value.name,
    'description': value.description,
    'footprint': value.footprint,
    'tint': value.tint,
    'priceBaseUnits': value.priceBaseUnits,
    'maxSupply': value.maxSupply,
    'model': value.model,
    'decorValue': value.decorValue,
    'cosmeticId': value.cosmeticId,
    'liveVersion': value.liveVersion,
    'withdrawnReason': value.withdrawnReason,
    'archivedAt': value.archivedAt === undefined ? undefined : (value.archivedAt === null ? null : value.archivedAt.toISOString()),
    'draftUpdatedAt': (value.draftUpdatedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

