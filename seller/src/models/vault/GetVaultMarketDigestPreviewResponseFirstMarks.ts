import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDigestPreviewResponseFirstMarks {
  bookKey: string;
  name?: string | null;
  cents: number;
  quality: GetVaultMarketDigestPreviewResponseFirstMarksQualityEnum;
}

export enum GetVaultMarketDigestPreviewResponseFirstMarksQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketDigestPreviewResponseFirstMarksFromJSON(json: any): GetVaultMarketDigestPreviewResponseFirstMarks {
  return GetVaultMarketDigestPreviewResponseFirstMarksFromJSONTyped(json, false);
}

export function GetVaultMarketDigestPreviewResponseFirstMarksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDigestPreviewResponseFirstMarks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'cents': json['cents'],
    'quality': json['quality'],
  };
}

export function GetVaultMarketDigestPreviewResponseFirstMarksToJSON(value?: GetVaultMarketDigestPreviewResponseFirstMarks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'cents': value.cents,
    'quality': value.quality,
  };
}

