import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchItemResponseCellRegion {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function CreateBulkBatchItemResponseCellRegionFromJSON(json: any): CreateBulkBatchItemResponseCellRegion {
  return CreateBulkBatchItemResponseCellRegionFromJSONTyped(json, false);
}

export function CreateBulkBatchItemResponseCellRegionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemResponseCellRegion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'left': json['left'],
    'top': json['top'],
    'width': json['width'],
    'height': json['height'],
  };
}

export function CreateBulkBatchItemResponseCellRegionToJSON(value?: CreateBulkBatchItemResponseCellRegion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'left': value.left,
    'top': value.top,
    'width': value.width,
    'height': value.height,
  };
}

