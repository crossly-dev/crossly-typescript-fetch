import { exists, mapValues } from '../../runtime.ts';
export interface CreateDesignToolImportRequest {
  file?: string;
  nodeIds?: Array<string>;
  tool: string;
  use: CreateDesignToolImportRequestUseEnum;
  design?: string;
}

export enum CreateDesignToolImportRequestUseEnum {
  Ads = 'ads',
  Branding = 'branding',
  Lookbooks = 'lookbooks',
  SiteEditor = 'site-editor',
  ShareCards = 'share-cards'
}

export function CreateDesignToolImportRequestFromJSON(json: any): CreateDesignToolImportRequest {
  return CreateDesignToolImportRequestFromJSONTyped(json, false);
}

export function CreateDesignToolImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDesignToolImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'file': !exists(json, 'file') ? undefined : json['file'],
    'nodeIds': !exists(json, 'nodeIds') ? undefined : json['nodeIds'],
    'tool': json['tool'],
    'use': json['use'],
    'design': !exists(json, 'design') ? undefined : json['design'],
  };
}

export function CreateDesignToolImportRequestToJSON(value?: CreateDesignToolImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'file': value.file,
    'nodeIds': value.nodeIds,
    'tool': value.tool,
    'use': value.use,
    'design': value.design,
  };
}

