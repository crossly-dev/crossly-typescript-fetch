import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOrderHandlingResponseSections,
  GetVaultMarketOrderHandlingResponseSectionsFromJSON,
  GetVaultMarketOrderHandlingResponseSectionsFromJSONTyped,
  GetVaultMarketOrderHandlingResponseSectionsToJSON,
} from './GetVaultMarketOrderHandlingResponseSections.ts';

export interface GetVaultMarketOrderHandlingResponse {
  version: string;
  sections: Array<GetVaultMarketOrderHandlingResponseSections>;
}

export function GetVaultMarketOrderHandlingResponseFromJSON(json: any): GetVaultMarketOrderHandlingResponse {
  return GetVaultMarketOrderHandlingResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOrderHandlingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOrderHandlingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'sections': ((json['sections'] as Array<any>).map(GetVaultMarketOrderHandlingResponseSectionsFromJSON)),
  };
}

export function GetVaultMarketOrderHandlingResponseToJSON(value?: GetVaultMarketOrderHandlingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'sections': ((value.sections as Array<any>).map(GetVaultMarketOrderHandlingResponseSectionsToJSON)),
  };
}

