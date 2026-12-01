import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOrderHandlingResponseSections {
  heading: string;
  lines: Array<string>;
}

export function GetVaultMarketOrderHandlingResponseSectionsFromJSON(json: any): GetVaultMarketOrderHandlingResponseSections {
  return GetVaultMarketOrderHandlingResponseSectionsFromJSONTyped(json, false);
}

export function GetVaultMarketOrderHandlingResponseSectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOrderHandlingResponseSections {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'heading': json['heading'],
    'lines': json['lines'],
  };
}

export function GetVaultMarketOrderHandlingResponseSectionsToJSON(value?: GetVaultMarketOrderHandlingResponseSections | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'heading': value.heading,
    'lines': value.lines,
  };
}

