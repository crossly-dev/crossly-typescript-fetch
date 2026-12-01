import { exists, mapValues } from '../../runtime.ts';
export interface GetLookbookDesignResponseDataDesignPages {
  id: string;
  name: string;
  elements: Array<any>;
}

export function GetLookbookDesignResponseDataDesignPagesFromJSON(json: any): GetLookbookDesignResponseDataDesignPages {
  return GetLookbookDesignResponseDataDesignPagesFromJSONTyped(json, false);
}

export function GetLookbookDesignResponseDataDesignPagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLookbookDesignResponseDataDesignPages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'elements': json['elements'],
  };
}

export function GetLookbookDesignResponseDataDesignPagesToJSON(value?: GetLookbookDesignResponseDataDesignPages | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'elements': value.elements,
  };
}

