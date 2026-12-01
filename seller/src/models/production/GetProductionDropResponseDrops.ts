import { exists, mapValues } from '../../runtime.ts';
export interface GetProductionDropResponseDrops {
  unitId: string;
  editionNumber: number;
  designerGrant: boolean;
  fulfillmentStatus: string;
  trackingCode?: string | null;
  labelUrl?: string | null;
  soldAt?: Date | null;
  candidateId: string;
  cosmeticName: string;
  previewImageUrl?: string | null;
}

export function GetProductionDropResponseDropsFromJSON(json: any): GetProductionDropResponseDrops {
  return GetProductionDropResponseDropsFromJSONTyped(json, false);
}

export function GetProductionDropResponseDropsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionDropResponseDrops {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitId': json['unitId'],
    'editionNumber': json['editionNumber'],
    'designerGrant': json['designerGrant'],
    'fulfillmentStatus': json['fulfillmentStatus'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
    'candidateId': json['candidateId'],
    'cosmeticName': json['cosmeticName'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
  };
}

export function GetProductionDropResponseDropsToJSON(value?: GetProductionDropResponseDrops | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitId': value.unitId,
    'editionNumber': value.editionNumber,
    'designerGrant': value.designerGrant,
    'fulfillmentStatus': value.fulfillmentStatus,
    'trackingCode': value.trackingCode,
    'labelUrl': value.labelUrl,
    'soldAt': value.soldAt === undefined ? undefined : (value.soldAt === null ? null : value.soldAt.toISOString()),
    'candidateId': value.candidateId,
    'cosmeticName': value.cosmeticName,
    'previewImageUrl': value.previewImageUrl,
  };
}

