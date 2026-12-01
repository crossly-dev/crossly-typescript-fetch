import { exists, mapValues } from '../../runtime.ts';
/**
 * Which header actions apply.
 */
export interface GetCreatorCollectionResponseDataActions {
  deploy: boolean;
  withdraw: boolean;
  deleteDraft: boolean;
  removeClaim: boolean;
  editDraft: boolean;
  tools: boolean;
  startLaunch: boolean;
  publicPage: boolean;
}

export function GetCreatorCollectionResponseDataActionsFromJSON(json: any): GetCreatorCollectionResponseDataActions {
  return GetCreatorCollectionResponseDataActionsFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataActions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deploy': json['deploy'],
    'withdraw': json['withdraw'],
    'deleteDraft': json['deleteDraft'],
    'removeClaim': json['removeClaim'],
    'editDraft': json['editDraft'],
    'tools': json['tools'],
    'startLaunch': json['startLaunch'],
    'publicPage': json['publicPage'],
  };
}

export function GetCreatorCollectionResponseDataActionsToJSON(value?: GetCreatorCollectionResponseDataActions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deploy': value.deploy,
    'withdraw': value.withdraw,
    'deleteDraft': value.deleteDraft,
    'removeClaim': value.removeClaim,
    'editDraft': value.editDraft,
    'tools': value.tools,
    'startLaunch': value.startLaunch,
    'publicPage': value.publicPage,
  };
}

