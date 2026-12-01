import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigFormatPreorder {
  shipBy: string;
  depositBps?: number | null;
}

export function ListBrandingDropsItemConfigFormatPreorderFromJSON(json: any): ListBrandingDropsItemConfigFormatPreorder {
  return ListBrandingDropsItemConfigFormatPreorderFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigFormatPreorderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigFormatPreorder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipBy': json['shipBy'],
    'depositBps': !exists(json, 'depositBps') ? undefined : json['depositBps'],
  };
}

export function ListBrandingDropsItemConfigFormatPreorderToJSON(value?: ListBrandingDropsItemConfigFormatPreorder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shipBy': value.shipBy,
    'depositBps': value.depositBps,
  };
}

