import * as runtime from '../runtime.ts';
import {
  CreateAiDetectionDisputeResponse,
  CreateAiDetectionDisputeResponseFromJSON,
  CreateAiDetectionDisputeResponseToJSON,
  CreateAiExtractReceiptResponse,
  CreateAiExtractReceiptResponseFromJSON,
  CreateAiExtractReceiptResponseToJSON,
  CreateEventRequest,
  CreateEventRequestFromJSON,
  CreateEventRequestToJSON,
  CreateInventoryCsvExportRequest,
  CreateInventoryCsvExportRequestFromJSON,
  CreateInventoryCsvExportRequestToJSON,
  CreateListingBulkAttachShowResponse,
  CreateListingBulkAttachShowResponseFromJSON,
  CreateListingBulkAttachShowResponseToJSON,
  CreateListingBulkAutomationResponse,
  CreateListingBulkAutomationResponseFromJSON,
  CreateListingBulkAutomationResponseToJSON,
  CreateListingBulkCrosspostPreflightRequest,
  CreateListingBulkCrosspostPreflightRequestFromJSON,
  CreateListingBulkCrosspostPreflightRequestToJSON,
  CreateListingBulkCrosspostPreflightResponse,
  CreateListingBulkCrosspostPreflightResponseFromJSON,
  CreateListingBulkCrosspostPreflightResponseToJSON,
  CreateListingBulkCrosspostRequest,
  CreateListingBulkCrosspostRequestFromJSON,
  CreateListingBulkCrosspostRequestToJSON,
  CreateListingBulkCrosspostResponse,
  CreateListingBulkCrosspostResponseFromJSON,
  CreateListingBulkCrosspostResponseToJSON,
  CreateListingBulkDeleteRequest,
  CreateListingBulkDeleteRequestFromJSON,
  CreateListingBulkDeleteRequestToJSON,
  CreateListingBulkDeleteResponse,
  CreateListingBulkDeleteResponseFromJSON,
  CreateListingBulkDeleteResponseToJSON,
  CreateListingBulkDelistPreviewResponse,
  CreateListingBulkDelistPreviewResponseFromJSON,
  CreateListingBulkDelistPreviewResponseToJSON,
  CreateListingBulkDuplicateRequest,
  CreateListingBulkDuplicateRequestFromJSON,
  CreateListingBulkDuplicateRequestToJSON,
  CreateListingBulkDuplicateResponse,
  CreateListingBulkDuplicateResponseFromJSON,
  CreateListingBulkDuplicateResponseToJSON,
  CreateListingBulkHardDeleteResponse,
  CreateListingBulkHardDeleteResponseFromJSON,
  CreateListingBulkHardDeleteResponseToJSON,
  CreateListingBulkRelistRequest,
  CreateListingBulkRelistRequestFromJSON,
  CreateListingBulkRelistRequestToJSON,
  CreateListingBulkRequest,
  CreateListingBulkRequestFromJSON,
  CreateListingBulkRequestToJSON,
  CreateListingBulkResponse,
  CreateListingBulkResponseFromJSON,
  CreateListingBulkResponseToJSON,
  CreateListingBulkUpdatePreviewRequest,
  CreateListingBulkUpdatePreviewRequestFromJSON,
  CreateListingBulkUpdatePreviewRequestToJSON,
  CreateListingBulkUpdatePreviewResponse,
  CreateListingBulkUpdatePreviewResponseFromJSON,
  CreateListingBulkUpdatePreviewResponseToJSON,
  CreateListingBulkUpdateRequest,
  CreateListingBulkUpdateRequestFromJSON,
  CreateListingBulkUpdateRequestToJSON,
  CreateListingBulkUpdateResponse,
  CreateListingBulkUpdateResponseFromJSON,
  CreateListingBulkUpdateResponseToJSON,
  CreateListingByIdRequest,
  CreateListingByIdRequestFromJSON,
  CreateListingByIdRequestToJSON,
  CreateListingByIdResponse,
  CreateListingByIdResponseFromJSON,
  CreateListingByIdResponseToJSON,
  CreateListingChangeSetRevertResponse,
  CreateListingChangeSetRevertResponseFromJSON,
  CreateListingChangeSetRevertResponseToJSON,
  CreateListingCheckDuplicateRequest,
  CreateListingCheckDuplicateRequestFromJSON,
  CreateListingCheckDuplicateRequestToJSON,
  CreateListingCheckDuplicateResponse,
  CreateListingCheckDuplicateResponseFromJSON,
  CreateListingCheckDuplicateResponseToJSON,
  CreateListingCombineResponse,
  CreateListingCombineResponseFromJSON,
  CreateListingCombineResponseToJSON,
  CreateListingCsvImportCommitRequest,
  CreateListingCsvImportCommitRequestFromJSON,
  CreateListingCsvImportCommitRequestToJSON,
  CreateListingCsvImportCommitResponse,
  CreateListingCsvImportCommitResponseFromJSON,
  CreateListingCsvImportCommitResponseToJSON,
  CreateListingCsvImportValidateResponse,
  CreateListingCsvImportValidateResponseFromJSON,
  CreateListingCsvImportValidateResponseToJSON,
  CreateListingDelistOutcomeRetryRequest,
  CreateListingDelistOutcomeRetryRequestFromJSON,
  CreateListingDelistOutcomeRetryRequestToJSON,
  CreateListingDelistOutcomeRetryResponse,
  CreateListingDelistOutcomeRetryResponseFromJSON,
  CreateListingDelistOutcomeRetryResponseToJSON,
  CreateListingDiscrepancyResolveRequest,
  CreateListingDiscrepancyResolveRequestFromJSON,
  CreateListingDiscrepancyResolveRequestToJSON,
  CreateListingDiscrepancyResolveResponse,
  CreateListingDiscrepancyResolveResponseFromJSON,
  CreateListingDiscrepancyResolveResponseToJSON,
  CreateListingDuplicateRequest,
  CreateListingDuplicateRequestFromJSON,
  CreateListingDuplicateRequestToJSON,
  CreateListingDuplicateResponse,
  CreateListingDuplicateResponseFromJSON,
  CreateListingDuplicateResponseToJSON,
  CreateListingImportByUrlRequest,
  CreateListingImportByUrlRequestFromJSON,
  CreateListingImportByUrlRequestToJSON,
  CreateListingImportByUrlResponse,
  CreateListingImportByUrlResponseFromJSON,
  CreateListingImportByUrlResponseToJSON,
  CreateListingIssueDismissRequest,
  CreateListingIssueDismissRequestFromJSON,
  CreateListingIssueDismissRequestToJSON,
  CreateListingIssueDismissResponse,
  CreateListingIssueDismissResponseFromJSON,
  CreateListingIssueDismissResponseToJSON,
  CreateListingIssueFixResponse,
  CreateListingIssueFixResponseFromJSON,
  CreateListingIssueFixResponseToJSON,
  CreateListingMagicFillRequest,
  CreateListingMagicFillRequestFromJSON,
  CreateListingMagicFillRequestToJSON,
  CreateListingMagicFillResponse,
  CreateListingMagicFillResponseFromJSON,
  CreateListingMagicFillResponseToJSON,
  CreateListingMarketplaceFitRequest,
  CreateListingMarketplaceFitRequestFromJSON,
  CreateListingMarketplaceFitRequestToJSON,
  CreateListingMarketplaceFitResponse,
  CreateListingMarketplaceFitResponseFromJSON,
  CreateListingMarketplaceFitResponseToJSON,
  CreateListingMergeRequest,
  CreateListingMergeRequestFromJSON,
  CreateListingMergeRequestToJSON,
  CreateListingMergeResponse,
  CreateListingMergeResponseFromJSON,
  CreateListingMergeResponseToJSON,
  CreateListingPhotoCleanupRequest,
  CreateListingPhotoCleanupRequestFromJSON,
  CreateListingPhotoCleanupRequestToJSON,
  CreateListingPhotoCleanupResponse,
  CreateListingPhotoCleanupResponseFromJSON,
  CreateListingPhotoCleanupResponseToJSON,
  CreateListingPhotoVariantRevertResponse,
  CreateListingPhotoVariantRevertResponseFromJSON,
  CreateListingPhotoVariantRevertResponseToJSON,
  CreateListingProposalApplyRequest,
  CreateListingProposalApplyRequestFromJSON,
  CreateListingProposalApplyRequestToJSON,
  CreateListingProposalApplyResponse,
  CreateListingProposalApplyResponseFromJSON,
  CreateListingProposalApplyResponseToJSON,
  CreateListingProposalRegenerateRequest,
  CreateListingProposalRegenerateRequestFromJSON,
  CreateListingProposalRegenerateRequestToJSON,
  CreateListingProposalRequest,
  CreateListingProposalRequestFromJSON,
  CreateListingProposalRequestToJSON,
  CreateListingPublishTaskDiscardResponse,
  CreateListingPublishTaskDiscardResponseFromJSON,
  CreateListingPublishTaskDiscardResponseToJSON,
  CreateListingPublishTaskRetryRequest,
  CreateListingPublishTaskRetryRequestFromJSON,
  CreateListingPublishTaskRetryRequestToJSON,
  CreateListingPublishTaskRetryResponse,
  CreateListingPublishTaskRetryResponseFromJSON,
  CreateListingPublishTaskRetryResponseToJSON,
  CreateListingRequest,
  CreateListingRequestFromJSON,
  CreateListingRequestToJSON,
  CreateListingResponse,
  CreateListingResponseFromJSON,
  CreateListingResponseToJSON,
  CreateListingScheduleRequest,
  CreateListingScheduleRequestFromJSON,
  CreateListingScheduleRequestToJSON,
  CreateListingScheduleResponse,
  CreateListingScheduleResponseFromJSON,
  CreateListingScheduleResponseToJSON,
  CreateListingSearchParseRequest,
  CreateListingSearchParseRequestFromJSON,
  CreateListingSearchParseRequestToJSON,
  CreateListingSearchParseResponse,
  CreateListingSearchParseResponseFromJSON,
  CreateListingSearchParseResponseToJSON,
  CreateListingTagBulkRequest,
  CreateListingTagBulkRequestFromJSON,
  CreateListingTagBulkRequestToJSON,
  CreateListingTagBulkResponse,
  CreateListingTagBulkResponseFromJSON,
  CreateListingTagBulkResponseToJSON,
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestToJSON,
  CreateListingTagRenameResponse,
  CreateListingTagRenameResponseFromJSON,
  CreateListingTagRenameResponseToJSON,
  CreateListingUnscheduleRequest,
  CreateListingUnscheduleRequestFromJSON,
  CreateListingUnscheduleRequestToJSON,
  CreateListingUnscheduleResponse,
  CreateListingUnscheduleResponseFromJSON,
  CreateListingUnscheduleResponseToJSON,
  CreateListingWordCheckResponse,
  CreateListingWordCheckResponseFromJSON,
  CreateListingWordCheckResponseToJSON,
  CreateListingWordRuleResponse,
  CreateListingWordRuleResponseFromJSON,
  CreateListingWordRuleResponseToJSON,
  CreateLiveDestinationRequest,
  CreateLiveDestinationRequestFromJSON,
  CreateLiveDestinationRequestToJSON,
  CreateLiveStreamClipRequest,
  CreateLiveStreamClipRequestFromJSON,
  CreateLiveStreamClipRequestToJSON,
  CreateLiveStreamClipResponse,
  CreateLiveStreamClipResponseFromJSON,
  CreateLiveStreamClipResponseToJSON,
  CreateLiveStreamConnectionResponse,
  CreateLiveStreamConnectionResponseFromJSON,
  CreateLiveStreamConnectionResponseToJSON,
  CreateLiveStreamNextLineupRequest,
  CreateLiveStreamNextLineupRequestFromJSON,
  CreateLiveStreamNextLineupRequestToJSON,
  CreateLiveStreamNextLineupResponse,
  CreateLiveStreamNextLineupResponseFromJSON,
  CreateLiveStreamNextLineupResponseToJSON,
  CreateLiveStreamRequest,
  CreateLiveStreamRequestFromJSON,
  CreateLiveStreamRequestToJSON,
  CreatePassportDraftCaptureLinkResponse,
  CreatePassportDraftCaptureLinkResponseFromJSON,
  CreatePassportDraftCaptureLinkResponseToJSON,
  CreatePassportDraftRequest,
  CreatePassportDraftRequestFromJSON,
  CreatePassportDraftRequestToJSON,
  CreatePassportPrintRequest,
  CreatePassportPrintRequestFromJSON,
  CreatePassportPrintRequestToJSON,
  CreatePassportPrintResponse,
  CreatePassportPrintResponseFromJSON,
  CreatePassportPrintResponseToJSON,
  CreatePassportRequest,
  CreatePassportRequestFromJSON,
  CreatePassportRequestToJSON,
  CreatePassportTagRequest,
  CreatePassportTagRequestFromJSON,
  CreatePassportTagRequestToJSON,
  CreateRentalBulkRentableRequest,
  CreateRentalBulkRentableRequestFromJSON,
  CreateRentalBulkRentableRequestToJSON,
  CreateRentalBulkRentableResponse,
  CreateRentalBulkRentableResponseFromJSON,
  CreateRentalBulkRentableResponseToJSON,
  CreateShopLimitRequestRequest,
  CreateShopLimitRequestRequestFromJSON,
  CreateShopLimitRequestRequestToJSON,
  CreateShopLimitRequestResponse,
  CreateShopLimitRequestResponseFromJSON,
  CreateShopLimitRequestResponseToJSON,
  CreateStoryRequest,
  CreateStoryRequestFromJSON,
  CreateStoryRequestToJSON,
  CreateStoryResponse,
  CreateStoryResponseFromJSON,
  CreateStoryResponseToJSON,
  CreateVariationGroupGenerateMatrixRequest,
  CreateVariationGroupGenerateMatrixRequestFromJSON,
  CreateVariationGroupGenerateMatrixRequestToJSON,
  CreateVariationGroupGenerateMatrixResponse,
  CreateVariationGroupGenerateMatrixResponseFromJSON,
  CreateVariationGroupGenerateMatrixResponseToJSON,
  CreateVariationGroupGenerateRequest,
  CreateVariationGroupGenerateRequestFromJSON,
  CreateVariationGroupGenerateRequestToJSON,
  CreateVariationGroupGenerateResponse,
  CreateVariationGroupGenerateResponseFromJSON,
  CreateVariationGroupGenerateResponseToJSON,
  CreateVariationGroupPublishRequest,
  CreateVariationGroupPublishRequestFromJSON,
  CreateVariationGroupPublishRequestToJSON,
  CreateVariationGroupPublishResponse,
  CreateVariationGroupPublishResponseFromJSON,
  CreateVariationGroupPublishResponseToJSON,
  CreateVariationGroupRequest,
  CreateVariationGroupRequestFromJSON,
  CreateVariationGroupRequestToJSON,
  CreateVariationGroupResponse,
  CreateVariationGroupResponseFromJSON,
  CreateVariationGroupResponseToJSON,
  CreateVideoStudioFinalizeRequest,
  CreateVideoStudioFinalizeRequestFromJSON,
  CreateVideoStudioFinalizeRequestToJSON,
  CreateVideoStudioFinalizeResponse,
  CreateVideoStudioFinalizeResponseFromJSON,
  CreateVideoStudioFinalizeResponseToJSON,
  CreateVideoStudioUploadUrlResponse,
  CreateVideoStudioUploadUrlResponseFromJSON,
  CreateVideoStudioUploadUrlResponseToJSON,
  DeleteEventResponse,
  DeleteEventResponseFromJSON,
  DeleteEventResponseToJSON,
  DeleteListingResponse,
  DeleteListingResponseFromJSON,
  DeleteListingResponseToJSON,
  DeleteListingWordRuleResponse,
  DeleteListingWordRuleResponseFromJSON,
  DeleteListingWordRuleResponseToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  DeleteStoryResponse,
  DeleteStoryResponseFromJSON,
  DeleteStoryResponseToJSON,
  EnabledRequest,
  EnabledRequestFromJSON,
  EnabledRequestToJSON,
  EventResponse,
  EventResponseFromJSON,
  EventResponseToJSON,
  GetEventAnalyticResponse,
  GetEventAnalyticResponseFromJSON,
  GetEventAnalyticResponseToJSON,
  GetListingChangeSetResponse,
  GetListingChangeSetResponseFromJSON,
  GetListingChangeSetResponseToJSON,
  GetListingCsvColumnResponse,
  GetListingCsvColumnResponseFromJSON,
  GetListingCsvColumnResponseToJSON,
  GetListingDefaultResponse,
  GetListingDefaultResponseFromJSON,
  GetListingDefaultResponseToJSON,
  GetListingFacetResponse,
  GetListingFacetResponseFromJSON,
  GetListingFacetResponseToJSON,
  GetListingPhotoCleanupResponse,
  GetListingPhotoCleanupResponseFromJSON,
  GetListingPhotoCleanupResponseToJSON,
  GetListingReadinessResponse,
  GetListingReadinessResponseFromJSON,
  GetListingReadinessResponseToJSON,
  GetListingResponse,
  GetListingResponseFromJSON,
  GetListingResponseToJSON,
  GetListingSkuExistResponse,
  GetListingSkuExistResponseFromJSON,
  GetListingSkuExistResponseToJSON,
  GetListingWordRuleResponse,
  GetListingWordRuleResponseFromJSON,
  GetListingWordRuleResponseToJSON,
  GetLiveDestinationResponse,
  GetLiveDestinationResponseFromJSON,
  GetLiveDestinationResponseToJSON,
  GetLiveSettingResponse,
  GetLiveSettingResponseFromJSON,
  GetLiveSettingResponseToJSON,
  GetLiveShowUpcomingResponse,
  GetLiveShowUpcomingResponseFromJSON,
  GetLiveShowUpcomingResponseToJSON,
  GetLiveStreamAnalyticResponse,
  GetLiveStreamAnalyticResponseFromJSON,
  GetLiveStreamAnalyticResponseToJSON,
  GetLiveStreamDestinationResponse,
  GetLiveStreamDestinationResponseFromJSON,
  GetLiveStreamDestinationResponseToJSON,
  GetLiveStreamPromoteResponse,
  GetLiveStreamPromoteResponseFromJSON,
  GetLiveStreamPromoteResponseToJSON,
  GetLiveStreamPromoteSettingResponse,
  GetLiveStreamPromoteSettingResponseFromJSON,
  GetLiveStreamPromoteSettingResponseToJSON,
  GetLiveStreamRecapResponse,
  GetLiveStreamRecapResponseFromJSON,
  GetLiveStreamRecapResponseToJSON,
  GetPassportPrintResponse,
  GetPassportPrintResponseFromJSON,
  GetPassportPrintResponseToJSON,
  GetPassportResponse,
  GetPassportResponseFromJSON,
  GetPassportResponseToJSON,
  GetPricingSettingResponse,
  GetPricingSettingResponseFromJSON,
  GetPricingSettingResponseToJSON,
  GetPricingSoldCompResponse,
  GetPricingSoldCompResponseFromJSON,
  GetPricingSoldCompResponseToJSON,
  GetRentalPolicyResponse,
  GetRentalPolicyResponseFromJSON,
  GetRentalPolicyResponseToJSON,
  GetRentalSettingResponse,
  GetRentalSettingResponseFromJSON,
  GetRentalSettingResponseToJSON,
  GetShopLimitResponse,
  GetShopLimitResponseFromJSON,
  GetShopLimitResponseToJSON,
  GetStockxCatalogResponse,
  GetStockxCatalogResponseFromJSON,
  GetStockxCatalogResponseToJSON,
  GetStockxCatalogVariantMarketDataResponse,
  GetStockxCatalogVariantMarketDataResponseFromJSON,
  GetStockxCatalogVariantMarketDataResponseToJSON,
  GetStoryAnalyticResponse,
  GetStoryAnalyticResponseFromJSON,
  GetStoryAnalyticResponseToJSON,
  ListCalendarResponse,
  ListCalendarResponseFromJSON,
  ListCalendarResponseToJSON,
  ListEventAttendeesResponse,
  ListEventAttendeesResponseFromJSON,
  ListEventAttendeesResponseToJSON,
  ListEventsResponse,
  ListEventsResponseFromJSON,
  ListEventsResponseToJSON,
  ListListingAiDetectionsResponse,
  ListListingAiDetectionsResponseFromJSON,
  ListListingAiDetectionsResponseToJSON,
  ListListingChangeSetsResponse,
  ListListingChangeSetsResponseFromJSON,
  ListListingChangeSetsResponseToJSON,
  ListListingDelistOutcomesResponse,
  ListListingDelistOutcomesResponseFromJSON,
  ListListingDelistOutcomesResponseToJSON,
  ListListingDiscrepanciesResponse,
  ListListingDiscrepanciesResponseFromJSON,
  ListListingDiscrepanciesResponseToJSON,
  ListListingIdsResponse,
  ListListingIdsResponseFromJSON,
  ListListingIdsResponseToJSON,
  ListListingIssuesResponse,
  ListListingIssuesResponseFromJSON,
  ListListingIssuesResponseToJSON,
  ListListingProposalsResponse,
  ListListingProposalsResponseFromJSON,
  ListListingProposalsResponseToJSON,
  ListListingPublishTasksResponse,
  ListListingPublishTasksResponseFromJSON,
  ListListingPublishTasksResponseToJSON,
  ListListingRevisionsResponse,
  ListListingRevisionsResponseFromJSON,
  ListListingRevisionsResponseToJSON,
  ListListingScheduledResponse,
  ListListingScheduledResponseFromJSON,
  ListListingScheduledResponseToJSON,
  ListListingTagSuggestResponse,
  ListListingTagSuggestResponseFromJSON,
  ListListingTagSuggestResponseToJSON,
  ListListingTagsResponse,
  ListListingTagsResponseFromJSON,
  ListListingTagsResponseToJSON,
  ListListingsResponse,
  ListListingsResponseFromJSON,
  ListListingsResponseToJSON,
  ListLiveStreamClipsResponse,
  ListLiveStreamClipsResponseFromJSON,
  ListLiveStreamClipsResponseToJSON,
  ListLiveStreamsResponse,
  ListLiveStreamsResponseFromJSON,
  ListLiveStreamsResponseToJSON,
  ListPassportEventsResponse,
  ListPassportEventsResponseFromJSON,
  ListPassportEventsResponseToJSON,
  ListPassportPrintTargetsResponse,
  ListPassportPrintTargetsResponseFromJSON,
  ListPassportPrintTargetsResponseToJSON,
  ListPassportsResponse,
  ListPassportsResponseFromJSON,
  ListPassportsResponseToJSON,
  ListRentalOffersResponse,
  ListRentalOffersResponseFromJSON,
  ListRentalOffersResponseToJSON,
  ListStockxCatalogVariantsResponse,
  ListStockxCatalogVariantsResponseFromJSON,
  ListStockxCatalogVariantsResponseToJSON,
  ListStoriesResponse,
  ListStoriesResponseFromJSON,
  ListStoriesResponseToJSON,
  ListStoryAutoResponse,
  ListStoryAutoResponseFromJSON,
  ListStoryAutoResponseToJSON,
  ListingProposalResponse,
  ListingProposalResponseFromJSON,
  ListingProposalResponseToJSON,
  LiveDestinationResponse,
  LiveDestinationResponseFromJSON,
  LiveDestinationResponseToJSON,
  LiveStreamResponse,
  LiveStreamResponseFromJSON,
  LiveStreamResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  PassportDraftResponse,
  PassportDraftResponseFromJSON,
  PassportDraftResponseToJSON,
  PassportResponse,
  PassportResponseFromJSON,
  PassportResponseToJSON,
  UpdateEventRequest,
  UpdateEventRequestFromJSON,
  UpdateEventRequestToJSON,
  UpdateHotspotRequest,
  UpdateHotspotRequestFromJSON,
  UpdateHotspotRequestToJSON,
  UpdateHotspotResponse,
  UpdateHotspotResponseFromJSON,
  UpdateHotspotResponseToJSON,
  UpdateListingCsvPresetResponse,
  UpdateListingCsvPresetResponseFromJSON,
  UpdateListingCsvPresetResponseToJSON,
  UpdateListingCustomRequest,
  UpdateListingCustomRequestFromJSON,
  UpdateListingCustomRequestToJSON,
  UpdateListingCustomResponse,
  UpdateListingCustomResponseFromJSON,
  UpdateListingCustomResponseToJSON,
  UpdateListingDefaultResponse,
  UpdateListingDefaultResponseFromJSON,
  UpdateListingDefaultResponseToJSON,
  UpdateListingPlatformListingRequest,
  UpdateListingPlatformListingRequestFromJSON,
  UpdateListingPlatformListingRequestToJSON,
  UpdateListingPlatformListingResponse,
  UpdateListingPlatformListingResponseFromJSON,
  UpdateListingPlatformListingResponseToJSON,
  UpdateListingRequest,
  UpdateListingRequestFromJSON,
  UpdateListingRequestToJSON,
  UpdateListingResponse,
  UpdateListingResponseFromJSON,
  UpdateListingResponseToJSON,
  UpdateLiveDestinationRequest,
  UpdateLiveDestinationRequestFromJSON,
  UpdateLiveDestinationRequestToJSON,
  UpdateLiveSettingRequest,
  UpdateLiveSettingRequestFromJSON,
  UpdateLiveSettingRequestToJSON,
  UpdateLiveStreamDestinationRequest,
  UpdateLiveStreamDestinationRequestFromJSON,
  UpdateLiveStreamDestinationRequestToJSON,
  UpdateLiveStreamLineupRequest,
  UpdateLiveStreamLineupRequestFromJSON,
  UpdateLiveStreamLineupRequestToJSON,
  UpdateLiveStreamLineupResponse,
  UpdateLiveStreamLineupResponseFromJSON,
  UpdateLiveStreamLineupResponseToJSON,
  UpdateLiveStreamPromoteRequest,
  UpdateLiveStreamPromoteRequestFromJSON,
  UpdateLiveStreamPromoteRequestToJSON,
  UpdateLiveStreamPromoteSettingRequest,
  UpdateLiveStreamPromoteSettingRequestFromJSON,
  UpdateLiveStreamPromoteSettingRequestToJSON,
  UpdateLiveStreamRequest,
  UpdateLiveStreamRequestFromJSON,
  UpdateLiveStreamRequestToJSON,
  UpdateOrderAssigneeByIdResponse,
  UpdateOrderAssigneeByIdResponseFromJSON,
  UpdateOrderAssigneeByIdResponseToJSON,
  UpdateOrderAssigneeResponse,
  UpdateOrderAssigneeResponseFromJSON,
  UpdateOrderAssigneeResponseToJSON,
  UpdatePassportDraftRequest,
  UpdatePassportDraftRequestFromJSON,
  UpdatePassportDraftRequestToJSON,
  UpdatePassportRequest,
  UpdatePassportRequestFromJSON,
  UpdatePassportRequestToJSON,
  UpdatePassportResponse,
  UpdatePassportResponseFromJSON,
  UpdatePassportResponseToJSON,
  UpdatePricingSettingRequest,
  UpdatePricingSettingRequestFromJSON,
  UpdatePricingSettingRequestToJSON,
  UpdateRentalOfferRequest,
  UpdateRentalOfferRequestFromJSON,
  UpdateRentalOfferRequestToJSON,
  UpdateRentalOfferResponse,
  UpdateRentalOfferResponseFromJSON,
  UpdateRentalOfferResponseToJSON,
  UpdateRentalSettingRequest,
  UpdateRentalSettingRequestFromJSON,
  UpdateRentalSettingRequestToJSON,
  UpdateStoryAutoResponse,
  UpdateStoryAutoResponseFromJSON,
  UpdateStoryAutoResponseToJSON,
  UpdateVariationGroupRequest,
  UpdateVariationGroupRequestFromJSON,
  UpdateVariationGroupRequestToJSON,
  UpdatedResponse,
  UpdatedResponseFromJSON,
  UpdatedResponseToJSON,
} from '../models/index.ts';

export interface CreateAiDetectionDisputeRequest {
  id: string;
}

export interface CreateEventOperationRequest {
  createEventRequest: CreateEventRequest;
}

export interface CreateEventPublishRequest {
  id: string;
}

export interface CreateListingOperationRequest {
  createListingRequest: CreateListingRequest;
}

export interface CreateListingBulkOperationRequest {
  createListingBulkRequest: CreateListingBulkRequest;
}

export interface CreateListingBulkCheckStatusRequest {
  createListingBulkDeleteRequest: CreateListingBulkDeleteRequest;
}

export interface CreateListingBulkCrosspostOperationRequest {
  createListingBulkCrosspostRequest: CreateListingBulkCrosspostRequest;
}

export interface CreateListingBulkCrosspostPreflightOperationRequest {
  createListingBulkCrosspostPreflightRequest: CreateListingBulkCrosspostPreflightRequest;
}

export interface CreateListingBulkDeleteOperationRequest {
  createListingBulkDeleteRequest: CreateListingBulkDeleteRequest;
}

export interface CreateListingBulkDelistRequest {
  createListingBulkDeleteRequest: CreateListingBulkDeleteRequest;
}

export interface CreateListingBulkDelistPreviewRequest {
  createListingBulkDeleteRequest: CreateListingBulkDeleteRequest;
}

export interface CreateListingBulkDuplicateOperationRequest {
  createListingBulkDuplicateRequest: CreateListingBulkDuplicateRequest;
}

export interface CreateListingBulkHardDeleteRequest {
  createListingBulkDeleteRequest: CreateListingBulkDeleteRequest;
}

export interface CreateListingBulkRelistOperationRequest {
  createListingBulkRelistRequest: CreateListingBulkRelistRequest;
}

export interface CreateListingBulkUpdateOperationRequest {
  createListingBulkUpdateRequest: CreateListingBulkUpdateRequest;
}

export interface CreateListingBulkUpdatePreviewOperationRequest {
  createListingBulkUpdatePreviewRequest: CreateListingBulkUpdatePreviewRequest;
}

export interface CreateListingByIdOperationRequest {
  createListingByIdRequest: CreateListingByIdRequest;
}

export interface CreateListingChangeSetRevertRequest {
  id: string;
}

export interface CreateListingCheckDuplicateOperationRequest {
  createListingCheckDuplicateRequest?: CreateListingCheckDuplicateRequest;
}

export interface CreateListingCombineRequest {
  createListingMergeRequest: CreateListingMergeRequest;
}

export interface CreateListingCsvImportCommitOperationRequest {
  createListingCsvImportCommitRequest: CreateListingCsvImportCommitRequest;
}

export interface CreateListingCsvImportValidateRequest {
  createListingCsvImportCommitRequest: CreateListingCsvImportCommitRequest;
}

export interface CreateListingDelistOutcomeRetryOperationRequest {
  id: string;
  createListingDelistOutcomeRetryRequest: CreateListingDelistOutcomeRetryRequest;
}

export interface CreateListingDiscrepancyResolveOperationRequest {
  id: string;
  discrepancyId: string;
  createListingDiscrepancyResolveRequest: CreateListingDiscrepancyResolveRequest;
}

export interface CreateListingDuplicateOperationRequest {
  id: string;
  createListingDuplicateRequest: CreateListingDuplicateRequest;
}

export interface CreateListingImportByUrlOperationRequest {
  id: string;
  createListingImportByUrlRequest: CreateListingImportByUrlRequest;
}

export interface CreateListingIssueDismissOperationRequest {
  key: string;
  createListingIssueDismissRequest: CreateListingIssueDismissRequest;
}

export interface CreateListingIssueFixRequest {
  key: string;
}

export interface CreateListingMagicFillOperationRequest {
  id: string;
  createListingMagicFillRequest: CreateListingMagicFillRequest;
}

export interface CreateListingMarketplaceFitOperationRequest {
  createListingMarketplaceFitRequest: CreateListingMarketplaceFitRequest;
}

export interface CreateListingMergeOperationRequest {
  createListingMergeRequest: CreateListingMergeRequest;
}

export interface CreateListingPhotoCleanupOperationRequest {
  createListingPhotoCleanupRequest: CreateListingPhotoCleanupRequest;
}

export interface CreateListingPhotoVariantRevertRequest {
  variantId: string;
}

export interface CreateListingProposalOperationRequest {
  createListingProposalRequest?: CreateListingProposalRequest;
}

export interface CreateListingProposalApplyOperationRequest {
  id: string;
  createListingProposalApplyRequest?: CreateListingProposalApplyRequest;
}

export interface CreateListingProposalRegenerateOperationRequest {
  id: string;
  createListingProposalRegenerateRequest?: CreateListingProposalRegenerateRequest;
}

export interface CreateListingProposalRejectRequest {
  id: string;
  createInventoryCsvExportRequest?: CreateInventoryCsvExportRequest;
}

export interface CreateListingPublishTaskDiscardRequest {
  id: string;
}

export interface CreateListingPublishTaskRetryOperationRequest {
  createListingPublishTaskRetryRequest: CreateListingPublishTaskRetryRequest;
}

export interface CreateListingRevisionRestoreRequest {
  id: string;
  revisionId: string;
}

export interface CreateListingScheduleOperationRequest {
  createListingScheduleRequest: CreateListingScheduleRequest;
}

export interface CreateListingSearchParseOperationRequest {
  createListingSearchParseRequest: CreateListingSearchParseRequest;
}

export interface CreateListingTagBulkOperationRequest {
  createListingTagBulkRequest: CreateListingTagBulkRequest;
}

export interface CreateListingTagRenameOperationRequest {
  createListingTagRenameRequest: CreateListingTagRenameRequest;
}

export interface CreateListingUnscheduleOperationRequest {
  id: string;
  createListingUnscheduleRequest: CreateListingUnscheduleRequest;
}

export interface CreateLiveDestinationOperationRequest {
  createLiveDestinationRequest?: CreateLiveDestinationRequest;
}

export interface CreateLiveDestinationTestRequest {
  id: string;
}

export interface CreateLiveStreamOperationRequest {
  createLiveStreamRequest: CreateLiveStreamRequest;
}

export interface CreateLiveStreamClipOperationRequest {
  id: string;
  createLiveStreamClipRequest?: CreateLiveStreamClipRequest;
}

export interface CreateLiveStreamConnectionRequest {
  id: string;
}

export interface CreateLiveStreamConnectionRotateRequest {
  id: string;
}

export interface CreateLiveStreamEndRequest {
  id: string;
}

export interface CreateLiveStreamNextLineupOperationRequest {
  createLiveStreamNextLineupRequest: CreateLiveStreamNextLineupRequest;
}

export interface CreateLiveStreamPinLaunchRequest {
  id: string;
}

export interface CreateLiveStreamStartRequest {
  id: string;
}

export interface CreatePassportOperationRequest {
  createPassportRequest: CreatePassportRequest;
}

export interface CreatePassportDraftOperationRequest {
  createPassportDraftRequest?: CreatePassportDraftRequest;
}

export interface CreatePassportDraftActivateRequest {
  id: string;
}

export interface CreatePassportDraftCaptureLinkRequest {
  id: string;
}

export interface CreatePassportPrintOperationRequest {
  createPassportPrintRequest?: CreatePassportPrintRequest;
}

export interface CreatePassportRevokeRequest {
  id: string;
}

export interface CreatePassportTagOperationRequest {
  id: string;
  createPassportTagRequest: CreatePassportTagRequest;
}

export interface CreateRentalBulkRentableOperationRequest {
  createRentalBulkRentableRequest: CreateRentalBulkRentableRequest;
}

export interface CreateShopLimitRequestOperationRequest {
  createShopLimitRequestRequest: CreateShopLimitRequestRequest;
}

export interface CreateStoryOperationRequest {
  createStoryRequest: CreateStoryRequest;
}

export interface CreateVariationGroupOperationRequest {
  createVariationGroupRequest: CreateVariationGroupRequest;
}

export interface CreateVariationGroupGenerateOperationRequest {
  createVariationGroupGenerateRequest: CreateVariationGroupGenerateRequest;
}

export interface CreateVariationGroupGenerateMatrixOperationRequest {
  createVariationGroupGenerateMatrixRequest: CreateVariationGroupGenerateMatrixRequest;
}

export interface CreateVariationGroupPublishOperationRequest {
  id: string;
  createVariationGroupPublishRequest: CreateVariationGroupPublishRequest;
}

export interface CreateVideoStudioFinalizeOperationRequest {
  createVideoStudioFinalizeRequest?: CreateVideoStudioFinalizeRequest;
}

export interface DeleteEventRequest {
  id: string;
}

export interface DeleteListingRequest {
  id: string;
  platforms?: string;
  platformListingIds?: string;
}

export interface DeleteListingTagRequest {
  tag: string;
}

export interface DeleteListingWordRuleRequest {
  id: string;
}

export interface DeleteLiveClipRequest {
  clipId: string;
}

export interface DeleteLiveDestinationRequest {
  id: string;
}

export interface DeleteLiveStreamPinLaunchRequest {
  id: string;
}

export interface DeleteRentalOfferRequest {
  platformListingId: string;
}

export interface DeleteStoryRequest {
  id: string;
}

export interface DeleteVariationGroupRequest {
  id: string;
}

export interface GetEventRequest {
  id: string;
}

export interface GetEventAnalyticRequest {
  id: string;
}

export interface GetListingRequest {
  id: string;
}

export interface GetListingChangeSetRequest {
  id: string;
}

export interface GetListingPhotoCleanupRequest {
  jobId: string;
}

export interface GetListingProposalRequest {
  id: string;
}

export interface GetListingReadinessRequest {
  id: string;
  platforms?: string;
}

export interface GetListingSkuExistRequest {
  sku: string;
}

export interface GetLiveShowUpcomingRequest {
  include?: string;
}

export interface GetLiveStreamAnalyticRequest {
  id: string;
}

export interface GetLiveStreamDestinationRequest {
  id: string;
}

export interface GetLiveStreamPromoteRequest {
  id: string;
}

export interface GetLiveStreamRecapRequest {
  id: string;
}

export interface GetPassportRequest {
  id: string;
}

export interface GetPassportDraftRequest {
  id: string;
}

export interface GetPassportPrintRequest {
  jobId: string;
}

export interface GetPricingSoldCompRequest {
  marketSkuId?: string;
  condition?: string;
  listingId?: string;
}

export interface GetRentalPolicyRequest {
  listingId?: string;
}

export interface GetStockxCatalogRequest {
  q: string;
  page?: number;
  pageSize?: number;
}

export interface GetStockxCatalogVariantMarketDataRequest {
  productId: string;
  variantId: string;
  currency?: string;
}

export interface GetStoryAnalyticRequest {
  id: string;
}

export interface ListCalendarRequest {
  from?: string;
  to?: string;
  kinds?: string;
}

export interface ListEventAttendeesRequest {
  id: string;
}

export interface ListListingAiDetectionsRequest {
  id: string;
}

export interface ListListingChangeSetsRequest {
  limit?: number;
  before?: string;
  source?: ListListingChangeSetsSourceEnum;
}

export interface ListListingDelistOutcomesRequest {
  from?: string;
  status?: ListListingDelistOutcomesStatusEnum;
  listingId?: string;
  page?: number;
  limit?: number;
}

export interface ListListingDiscrepanciesRequest {
  id: string;
}

export interface ListListingIssuesRequest {
  type?: ListListingIssuesTypeEnum;
  listingId?: string;
  page?: number;
  limit?: number;
}

export interface ListListingProposalsRequest {
  status?: ListListingProposalsStatusEnum;
  source?: ListListingProposalsSourceEnum;
  limit?: number;
  before?: string;
}

export interface ListListingPublishTasksRequest {
  state?: ListListingPublishTasksStateEnum;
  limit?: number;
  cursor?: string;
  platform?: string;
  listingId?: string;
}

export interface ListListingRevisionsRequest {
  id: string;
  limit?: number;
  before?: string;
}

export interface ListListingScheduledRequest {
  from?: Date;
  to?: Date;
  verb?: ListListingScheduledVerbEnum;
}

export interface ListListingTagSuggestRequest {
  listingId: string;
}

export interface ListListingTagsRequest {
  q?: string;
  limit?: number;
}

export interface ListListingsRequest {
  page?: number;
  limit?: number;
  platform?: string;
  status?: string;
  sku?: string;
  updatedSince?: Date;
  kind?: ListListingsKindEnum;
  tag?: Array<string>;
  stillLive?: boolean;
  assignee?: string;
  sortBy?: ListListingsSortByEnum;
  sortOrder?: ListListingsSortOrderEnum;
  listedDaysMin?: number;
  listedDaysMax?: number;
  noPriceChangeDays?: number;
  engagementMin?: number;
}

export interface ListLiveStreamClipsRequest {
  id: string;
}

export interface ListPassportEventsRequest {
  id: string;
}

export interface ListPassportsRequest {
  q?: string;
  status?: ListPassportsStatusEnum;
  custody?: ListPassportsCustodyEnum;
  tag?: ListPassportsTagEnum;
  printed?: ListPassportsPrintedEnum;
  itemId?: string;
  platformListingId?: string;
  cursor?: string;
  limit?: number;
}

export interface ListStockxCatalogVariantsRequest {
  productId: string;
}

export interface UpdateEventOperationRequest {
  id: string;
  updateEventRequest: UpdateEventRequest;
}

export interface UpdateHotspotOperationRequest {
  updateHotspotRequest: UpdateHotspotRequest;
}

export interface UpdateListingOperationRequest {
  id: string;
  updateListingRequest: UpdateListingRequest;
}

export interface UpdateListingAssigneeByIdRequest {
  id: string;
}

export interface UpdateListingCustomOperationRequest {
  id: string;
  updateListingCustomRequest: UpdateListingCustomRequest;
}

export interface UpdateListingPlatformListingOperationRequest {
  id: string;
  plId: string;
  updateListingPlatformListingRequest: UpdateListingPlatformListingRequest;
}

export interface UpdateListingWordRuleRequest {
  id: string;
}

export interface UpdateLiveDestinationOperationRequest {
  id: string;
  updateLiveDestinationRequest?: UpdateLiveDestinationRequest;
}

export interface UpdateLiveSettingOperationRequest {
  updateLiveSettingRequest?: UpdateLiveSettingRequest;
}

export interface UpdateLiveStreamOperationRequest {
  id: string;
  updateLiveStreamRequest?: UpdateLiveStreamRequest;
}

export interface UpdateLiveStreamDestinationOperationRequest {
  id: string;
  updateLiveStreamDestinationRequest?: UpdateLiveStreamDestinationRequest;
}

export interface UpdateLiveStreamLineupOperationRequest {
  id: string;
  updateLiveStreamLineupRequest: UpdateLiveStreamLineupRequest;
}

export interface UpdateLiveStreamPromoteOperationRequest {
  id: string;
  updateLiveStreamPromoteRequest?: UpdateLiveStreamPromoteRequest;
}

export interface UpdateLiveStreamPromoteSettingOperationRequest {
  updateLiveStreamPromoteSettingRequest?: UpdateLiveStreamPromoteSettingRequest;
}

export interface UpdatePassportOperationRequest {
  id: string;
  updatePassportRequest?: UpdatePassportRequest;
}

export interface UpdatePassportDraftOperationRequest {
  id: string;
  updatePassportDraftRequest?: UpdatePassportDraftRequest;
}

export interface UpdatePricingSettingOperationRequest {
  updatePricingSettingRequest: UpdatePricingSettingRequest;
}

export interface UpdateRentalOfferOperationRequest {
  platformListingId: string;
  updateRentalOfferRequest: UpdateRentalOfferRequest;
}

export interface UpdateRentalSettingOperationRequest {
  updateRentalSettingRequest?: UpdateRentalSettingRequest;
}

export interface UpdateStoryAutoRequest {
  kind: string;
  enabledRequest: EnabledRequest;
}

export interface UpdateVariationGroupOperationRequest {
  id: string;
  updateVariationGroupRequest?: UpdateVariationGroupRequest;
}

export class ListingsApi extends runtime.BaseAPI {

  /**
   * Dispute an AI-image detection on your photo (sends it to Crossly review).
   */
  async createAiDetectionDisputeRaw(requestParameters: CreateAiDetectionDisputeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAiDetectionDisputeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createAiDetectionDispute.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/ai-detections/{id}/dispute`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAiDetectionDisputeResponseFromJSON(jsonValue));
  }

  /**
   * Dispute an AI-image detection on your photo (sends it to Crossly review).
   */
  async createAiDetectionDispute(requestParameters: CreateAiDetectionDisputeRequest, initOverrides?: RequestInit): Promise<CreateAiDetectionDisputeResponse> {
    const response = await this.createAiDetectionDisputeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.
   */
  async createEventRaw(requestParameters: CreateEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<EventResponse>> {
    if (requestParameters.createEventRequest === null || requestParameters.createEventRequest === undefined) {
      throw new runtime.RequiredError('createEventRequest','Required parameter requestParameters.createEventRequest was null or undefined when calling createEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateEventRequestToJSON(requestParameters.createEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => EventResponseFromJSON(jsonValue));
  }

  /**
   * Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.
   */
  async createEvent(requestParameters: CreateEventOperationRequest, initOverrides?: RequestInit): Promise<EventResponse> {
    const response = await this.createEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish an event: its page goes live, and with notifyFollowers your followers are told once.
   */
  async createEventPublishRaw(requestParameters: CreateEventPublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<EventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createEventPublish.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => EventResponseFromJSON(jsonValue));
  }

  /**
   * Publish an event: its page goes live, and with notifyFollowers your followers are told once.
   */
  async createEventPublish(requestParameters: CreateEventPublishRequest, initOverrides?: RequestInit): Promise<EventResponse> {
    const response = await this.createEventPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Listing fields go in `data`. Channel apps can also send `categoryId` (GET /v1/categories/search), `itemSpecifics` (validated against GET /v1/categories/:id/aspects; `warnings` lists soft problems), `condition`, `brand`, per-marketplace `overrides` and `policies` (preset ids from GET /v1/policies), folded in the way the web form does: an override replaces the master value on that marketplace, anything derived only fills blanks.
   * Create a listing and fan out crosspost jobs across platforms.
   */
  async createListingRaw(requestParameters: CreateListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingResponse>> {
    if (requestParameters.createListingRequest === null || requestParameters.createListingRequest === undefined) {
      throw new runtime.RequiredError('createListingRequest','Required parameter requestParameters.createListingRequest was null or undefined when calling createListing.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingRequestToJSON(requestParameters.createListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingResponseFromJSON(jsonValue));
  }

  /**
   * Listing fields go in `data`. Channel apps can also send `categoryId` (GET /v1/categories/search), `itemSpecifics` (validated against GET /v1/categories/:id/aspects; `warnings` lists soft problems), `condition`, `brand`, per-marketplace `overrides` and `policies` (preset ids from GET /v1/policies), folded in the way the web form does: an override replaces the master value on that marketplace, anything derived only fills blanks.
   * Create a listing and fan out crosspost jobs across platforms.
   */
  async createListing(requestParameters: CreateListingOperationRequest, initOverrides?: RequestInit): Promise<CreateListingResponse> {
    const response = await this.createListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each item is a POST /v1/listings body plus a required `clientReferenceId` (your id for it). Items run in order and independently: `data[i].status` is `created`, `existing` (that reference was already used — the listing is returned, nothing is created) or `error` with the code the single route would give. `error` means no listing exists for the item. A listing that was saved but could not be sent to a platform (e.g. no weight) is `created`, with that platform in `skipped` (reason, code, details). `meta` counts each. Retrying a batch only creates what is missing.
   * Create up to 50 listings in one call, with a result per item.
   */
  async createListingBulkRaw(requestParameters: CreateListingBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkResponse>> {
    if (requestParameters.createListingBulkRequest === null || requestParameters.createListingBulkRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkRequest','Required parameter requestParameters.createListingBulkRequest was null or undefined when calling createListingBulk.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkRequestToJSON(requestParameters.createListingBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkResponseFromJSON(jsonValue));
  }

  /**
   * Each item is a POST /v1/listings body plus a required `clientReferenceId` (your id for it). Items run in order and independently: `data[i].status` is `created`, `existing` (that reference was already used — the listing is returned, nothing is created) or `error` with the code the single route would give. `error` means no listing exists for the item. A listing that was saved but could not be sent to a platform (e.g. no weight) is `created`, with that platform in `skipped` (reason, code, details). `meta` counts each. Retrying a batch only creates what is missing.
   * Create up to 50 listings in one call, with a result per item.
   */
  async createListingBulk(requestParameters: CreateListingBulkOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkResponse> {
    const response = await this.createListingBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add listings to a show. source crossly: each listing’s Crossly copy joins the show’s lineup (mode lineup). source whatnot: the listing’s Whatnot tab records the show (mode lineup, reserved_for_live or flash_sale with flash.percent).
   */
  async createListingBulkAttachShowRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkAttachShowResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-attach-show`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkAttachShowResponseFromJSON(jsonValue));
  }

  /**
   * Add listings to a show. source crossly: each listing’s Crossly copy joins the show’s lineup (mode lineup). source whatnot: the listing’s Whatnot tab records the show (mode lineup, reserved_for_live or flash_sale with flash.percent).
   */
  async createListingBulkAttachShow(initOverrides?: RequestInit): Promise<CreateListingBulkAttachShowResponse> {
    const response = await this.createListingBulkAttachShowRaw(initOverrides);
    return await response.value();
  }

  /**
   * Body `{ verb, listingIds, params, filters? }`. `verb`: `offer_likers` (params `{ percent | amountCents, base?: \"current\" | \"original\", shippingDiscount?, message?, platforms? }`: a private offer to likers, and to eBay watchers; each marketplace\'s minimum discount, cooldown and per-listing count apply, and no offer goes below the seller\'s offer floor or break-even), `share` (`{ platforms? }`), `relist` (`{ platforms?, minAgeDays? }`) or `price_drop` (`{ percent | amountCents, floorCents?, platforms? }`). Up to 500 listings. Each listing comes back with `eligible`, the `platforms` it runs on and why any copy was `skipped`; `skippedWhy` counts the reasons. Starts one workflow run per kind of step (listed in `runs`, visible in the seller\'s Automation run history); the automation guardrails and plan limits apply to every step.
   * Run a one-click bulk automation (offers, share, relist, price drop) on a selection.
   */
  async createListingBulkAutomationRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkAutomationResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-automation`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkAutomationResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ verb, listingIds, params, filters? }`. `verb`: `offer_likers` (params `{ percent | amountCents, base?: \"current\" | \"original\", shippingDiscount?, message?, platforms? }`: a private offer to likers, and to eBay watchers; each marketplace\'s minimum discount, cooldown and per-listing count apply, and no offer goes below the seller\'s offer floor or break-even), `share` (`{ platforms? }`), `relist` (`{ platforms?, minAgeDays? }`) or `price_drop` (`{ percent | amountCents, floorCents?, platforms? }`). Up to 500 listings. Each listing comes back with `eligible`, the `platforms` it runs on and why any copy was `skipped`; `skippedWhy` counts the reasons. Starts one workflow run per kind of step (listed in `runs`, visible in the seller\'s Automation run history); the automation guardrails and plan limits apply to every step.
   * Run a one-click bulk automation (offers, share, relist, price drop) on a selection.
   */
  async createListingBulkAutomation(initOverrides?: RequestInit): Promise<CreateListingBulkAutomationResponse> {
    const response = await this.createListingBulkAutomationRaw(initOverrides);
    return await response.value();
  }

  /**
   * Body `{ verb, listingIds, params, filters? }`. `verb`: `offer_likers` (params `{ percent | amountCents, base?: \"current\" | \"original\", shippingDiscount?, message?, platforms? }`: a private offer to likers, and to eBay watchers; each marketplace\'s minimum discount, cooldown and per-listing count apply, and no offer goes below the seller\'s offer floor or break-even), `share` (`{ platforms? }`), `relist` (`{ platforms?, minAgeDays? }`) or `price_drop` (`{ percent | amountCents, floorCents?, platforms? }`). Up to 500 listings. Each listing comes back with `eligible`, the `platforms` it runs on and why any copy was `skipped`; `skippedWhy` counts the reasons. Changes nothing.
   * Preview a one-click bulk automation: which listings are eligible and why the others are skipped.
   */
  async createListingBulkAutomationPreviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAiExtractReceiptResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-automation/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAiExtractReceiptResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ verb, listingIds, params, filters? }`. `verb`: `offer_likers` (params `{ percent | amountCents, base?: \"current\" | \"original\", shippingDiscount?, message?, platforms? }`: a private offer to likers, and to eBay watchers; each marketplace\'s minimum discount, cooldown and per-listing count apply, and no offer goes below the seller\'s offer floor or break-even), `share` (`{ platforms? }`), `relist` (`{ platforms?, minAgeDays? }`) or `price_drop` (`{ percent | amountCents, floorCents?, platforms? }`). Up to 500 listings. Each listing comes back with `eligible`, the `platforms` it runs on and why any copy was `skipped`; `skippedWhy` counts the reasons. Changes nothing.
   * Preview a one-click bulk automation: which listings are eligible and why the others are skipped.
   */
  async createListingBulkAutomationPreview(initOverrides?: RequestInit): Promise<CreateAiExtractReceiptResponse> {
    const response = await this.createListingBulkAutomationPreviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * Check listing status on platforms
   */
  async createListingBulkCheckStatusRaw(requestParameters: CreateListingBulkCheckStatusRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkDeleteResponse>> {
    if (requestParameters.createListingBulkDeleteRequest === null || requestParameters.createListingBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkDeleteRequest','Required parameter requestParameters.createListingBulkDeleteRequest was null or undefined when calling createListingBulkCheckStatus.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-check-status`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkDeleteRequestToJSON(requestParameters.createListingBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Check listing status on platforms
   */
  async createListingBulkCheckStatus(requestParameters: CreateListingBulkCheckStatusRequest, initOverrides?: RequestInit): Promise<CreateListingBulkDeleteResponse> {
    const response = await this.createListingBulkCheckStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk crosspost (no delist phase)
   */
  async createListingBulkCrosspostRaw(requestParameters: CreateListingBulkCrosspostOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkCrosspostResponse>> {
    if (requestParameters.createListingBulkCrosspostRequest === null || requestParameters.createListingBulkCrosspostRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkCrosspostRequest','Required parameter requestParameters.createListingBulkCrosspostRequest was null or undefined when calling createListingBulkCrosspost.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-crosspost`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkCrosspostRequestToJSON(requestParameters.createListingBulkCrosspostRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkCrosspostResponseFromJSON(jsonValue));
  }

  /**
   * Bulk crosspost (no delist phase)
   */
  async createListingBulkCrosspost(requestParameters: CreateListingBulkCrosspostOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkCrosspostResponse> {
    const response = await this.createListingBulkCrosspostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preflight a bulk crosspost: which marketplaces can take the selection
   */
  async createListingBulkCrosspostPreflightRaw(requestParameters: CreateListingBulkCrosspostPreflightOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkCrosspostPreflightResponse>> {
    if (requestParameters.createListingBulkCrosspostPreflightRequest === null || requestParameters.createListingBulkCrosspostPreflightRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkCrosspostPreflightRequest','Required parameter requestParameters.createListingBulkCrosspostPreflightRequest was null or undefined when calling createListingBulkCrosspostPreflight.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-crosspost/preflight`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkCrosspostPreflightRequestToJSON(requestParameters.createListingBulkCrosspostPreflightRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkCrosspostPreflightResponseFromJSON(jsonValue));
  }

  /**
   * Preflight a bulk crosspost: which marketplaces can take the selection
   */
  async createListingBulkCrosspostPreflight(requestParameters: CreateListingBulkCrosspostPreflightOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkCrosspostPreflightResponse> {
    const response = await this.createListingBulkCrosspostPreflightRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk archive + delist
   */
  async createListingBulkDeleteRaw(requestParameters: CreateListingBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkDeleteResponse>> {
    if (requestParameters.createListingBulkDeleteRequest === null || requestParameters.createListingBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkDeleteRequest','Required parameter requestParameters.createListingBulkDeleteRequest was null or undefined when calling createListingBulkDelete.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-delete`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkDeleteRequestToJSON(requestParameters.createListingBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Bulk archive + delist
   */
  async createListingBulkDelete(requestParameters: CreateListingBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkDeleteResponse> {
    const response = await this.createListingBulkDeleteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk delist from platforms
   */
  async createListingBulkDelistRaw(requestParameters: CreateListingBulkDelistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkDeleteResponse>> {
    if (requestParameters.createListingBulkDeleteRequest === null || requestParameters.createListingBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkDeleteRequest','Required parameter requestParameters.createListingBulkDeleteRequest was null or undefined when calling createListingBulkDelist.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-delist`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkDeleteRequestToJSON(requestParameters.createListingBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Bulk delist from platforms
   */
  async createListingBulkDelist(requestParameters: CreateListingBulkDelistRequest, initOverrides?: RequestInit): Promise<CreateListingBulkDeleteResponse> {
    const response = await this.createListingBulkDelistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview which marketplaces a delist would touch
   */
  async createListingBulkDelistPreviewRaw(requestParameters: CreateListingBulkDelistPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkDelistPreviewResponse>> {
    if (requestParameters.createListingBulkDeleteRequest === null || requestParameters.createListingBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkDeleteRequest','Required parameter requestParameters.createListingBulkDeleteRequest was null or undefined when calling createListingBulkDelistPreview.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-delist-preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkDeleteRequestToJSON(requestParameters.createListingBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkDelistPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Preview which marketplaces a delist would touch
   */
  async createListingBulkDelistPreview(requestParameters: CreateListingBulkDelistPreviewRequest, initOverrides?: RequestInit): Promise<CreateListingBulkDelistPreviewResponse> {
    const response = await this.createListingBulkDelistPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.
   */
  async createListingBulkDuplicateRaw(requestParameters: CreateListingBulkDuplicateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkDuplicateResponse>> {
    if (requestParameters.createListingBulkDuplicateRequest === null || requestParameters.createListingBulkDuplicateRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkDuplicateRequest','Required parameter requestParameters.createListingBulkDuplicateRequest was null or undefined when calling createListingBulkDuplicate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-duplicate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkDuplicateRequestToJSON(requestParameters.createListingBulkDuplicateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkDuplicateResponseFromJSON(jsonValue));
  }

  /**
   * One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.
   */
  async createListingBulkDuplicate(requestParameters: CreateListingBulkDuplicateOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkDuplicateResponse> {
    const response = await this.createListingBulkDuplicateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Permanently delete listings (live ones need allowLive)
   */
  async createListingBulkHardDeleteRaw(requestParameters: CreateListingBulkHardDeleteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkHardDeleteResponse>> {
    if (requestParameters.createListingBulkDeleteRequest === null || requestParameters.createListingBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkDeleteRequest','Required parameter requestParameters.createListingBulkDeleteRequest was null or undefined when calling createListingBulkHardDelete.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-hard-delete`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkDeleteRequestToJSON(requestParameters.createListingBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkHardDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Permanently delete listings (live ones need allowLive)
   */
  async createListingBulkHardDelete(requestParameters: CreateListingBulkHardDeleteRequest, initOverrides?: RequestInit): Promise<CreateListingBulkHardDeleteResponse> {
    const response = await this.createListingBulkHardDeleteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk relist across platforms
   */
  async createListingBulkRelistRaw(requestParameters: CreateListingBulkRelistOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkDeleteResponse>> {
    if (requestParameters.createListingBulkRelistRequest === null || requestParameters.createListingBulkRelistRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkRelistRequest','Required parameter requestParameters.createListingBulkRelistRequest was null or undefined when calling createListingBulkRelist.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-relist`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkRelistRequestToJSON(requestParameters.createListingBulkRelistRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Bulk relist across platforms
   */
  async createListingBulkRelist(requestParameters: CreateListingBulkRelistOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkDeleteResponse> {
    const response = await this.createListingBulkRelistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk update listing fields
   */
  async createListingBulkUpdateRaw(requestParameters: CreateListingBulkUpdateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkUpdateResponse>> {
    if (requestParameters.createListingBulkUpdateRequest === null || requestParameters.createListingBulkUpdateRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkUpdateRequest','Required parameter requestParameters.createListingBulkUpdateRequest was null or undefined when calling createListingBulkUpdate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-update`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkUpdateRequestToJSON(requestParameters.createListingBulkUpdateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkUpdateResponseFromJSON(jsonValue));
  }

  /**
   * Bulk update listing fields
   */
  async createListingBulkUpdate(requestParameters: CreateListingBulkUpdateOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkUpdateResponse> {
    const response = await this.createListingBulkUpdateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview a bulk listing field update
   */
  async createListingBulkUpdatePreviewRaw(requestParameters: CreateListingBulkUpdatePreviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingBulkUpdatePreviewResponse>> {
    if (requestParameters.createListingBulkUpdatePreviewRequest === null || requestParameters.createListingBulkUpdatePreviewRequest === undefined) {
      throw new runtime.RequiredError('createListingBulkUpdatePreviewRequest','Required parameter requestParameters.createListingBulkUpdatePreviewRequest was null or undefined when calling createListingBulkUpdatePreview.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/bulk-update/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingBulkUpdatePreviewRequestToJSON(requestParameters.createListingBulkUpdatePreviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingBulkUpdatePreviewResponseFromJSON(jsonValue));
  }

  /**
   * Preview a bulk listing field update
   */
  async createListingBulkUpdatePreview(requestParameters: CreateListingBulkUpdatePreviewOperationRequest, initOverrides?: RequestInit): Promise<CreateListingBulkUpdatePreviewResponse> {
    const response = await this.createListingBulkUpdatePreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Fetch hydrated listings by ID
   */
  async createListingByIdRaw(requestParameters: CreateListingByIdOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingByIdResponse>> {
    if (requestParameters.createListingByIdRequest === null || requestParameters.createListingByIdRequest === undefined) {
      throw new runtime.RequiredError('createListingByIdRequest','Required parameter requestParameters.createListingByIdRequest was null or undefined when calling createListingById.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/by-ids`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingByIdRequestToJSON(requestParameters.createListingByIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingByIdResponseFromJSON(jsonValue));
  }

  /**
   * Fetch hydrated listings by ID
   */
  async createListingById(requestParameters: CreateListingByIdOperationRequest, initOverrides?: RequestInit): Promise<CreateListingByIdResponse> {
    const response = await this.createListingByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Puts every listing of the change set back to its old values and pushes them to the marketplaces. Returns `changeSetId` (the undo, itself undoable), `reverted`, `skipped` ([{ listingId, field }]) and `bulkJobId`. 409 `change_set_already_reverted` when it was undone already; 400 `change_set_nothing_to_revert` when every field was edited again since, `change_set_revert_too_large` over 100 listings for fields other than title / description / price.
   * Undo a change set.
   */
  async createListingChangeSetRevertRaw(requestParameters: CreateListingChangeSetRevertRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingChangeSetRevertResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingChangeSetRevert.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/change-sets/{id}/revert`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingChangeSetRevertResponseFromJSON(jsonValue));
  }

  /**
   * Puts every listing of the change set back to its old values and pushes them to the marketplaces. Returns `changeSetId` (the undo, itself undoable), `reverted`, `skipped` ([{ listingId, field }]) and `bulkJobId`. 409 `change_set_already_reverted` when it was undone already; 400 `change_set_nothing_to_revert` when every field was edited again since, `change_set_revert_too_large` over 100 listings for fields other than title / description / price.
   * Undo a change set.
   */
  async createListingChangeSetRevert(requestParameters: CreateListingChangeSetRevertRequest, initOverrides?: RequestInit): Promise<CreateListingChangeSetRevertResponse> {
    const response = await this.createListingChangeSetRevertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check whether the seller already owns something matching this title/photo, and what to do about it.
   */
  async createListingCheckDuplicateRaw(requestParameters: CreateListingCheckDuplicateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingCheckDuplicateResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/check-duplicates`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingCheckDuplicateRequestToJSON(requestParameters.createListingCheckDuplicateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingCheckDuplicateResponseFromJSON(jsonValue));
  }

  /**
   * Check whether the seller already owns something matching this title/photo, and what to do about it.
   */
  async createListingCheckDuplicate(requestParameters: CreateListingCheckDuplicateOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateListingCheckDuplicateResponse> {
    const response = await this.createListingCheckDuplicateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Combine duplicate listings into one: sums their stock, delists and archives the rest.
   */
  async createListingCombineRaw(requestParameters: CreateListingCombineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingCombineResponse>> {
    if (requestParameters.createListingMergeRequest === null || requestParameters.createListingMergeRequest === undefined) {
      throw new runtime.RequiredError('createListingMergeRequest','Required parameter requestParameters.createListingMergeRequest was null or undefined when calling createListingCombine.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/combine`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingMergeRequestToJSON(requestParameters.createListingMergeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingCombineResponseFromJSON(jsonValue));
  }

  /**
   * Combine duplicate listings into one: sums their stock, delists and archives the rest.
   */
  async createListingCombine(requestParameters: CreateListingCombineRequest, initOverrides?: RequestInit): Promise<CreateListingCombineResponse> {
    const response = await this.createListingCombineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Export listings as CSV: the listings list query as `filter`, or `listingIds`, with `columns` [{ key, header }] (default: every column). Round-trips through csv/import (keep the Id column to update instead of adding).
   */
  async createListingCsvExportRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<string>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/csv/export`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.TextApiResponse(response) as any;
  }

  /**
   * Export listings as CSV: the listings list query as `filter`, or `listingIds`, with `columns` [{ key, header }] (default: every column). Round-trips through csv/import (keep the Id column to update instead of adding).
   */
  async createListingCsvExport(initOverrides?: RequestInit): Promise<string> {
    const response = await this.createListingCsvExportRaw(initOverrides);
    return await response.value();
  }

  /**
   * Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.
   */
  async createListingCsvImportCommitRaw(requestParameters: CreateListingCsvImportCommitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingCsvImportCommitResponse>> {
    if (requestParameters.createListingCsvImportCommitRequest === null || requestParameters.createListingCsvImportCommitRequest === undefined) {
      throw new runtime.RequiredError('createListingCsvImportCommitRequest','Required parameter requestParameters.createListingCsvImportCommitRequest was null or undefined when calling createListingCsvImportCommit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/csv/import/commit`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingCsvImportCommitRequestToJSON(requestParameters.createListingCsvImportCommitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingCsvImportCommitResponseFromJSON(jsonValue));
  }

  /**
   * Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.
   */
  async createListingCsvImportCommit(requestParameters: CreateListingCsvImportCommitOperationRequest, initOverrides?: RequestInit): Promise<CreateListingCsvImportCommitResponse> {
    const response = await this.createListingCsvImportCommitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.
   */
  async createListingCsvImportValidateRaw(requestParameters: CreateListingCsvImportValidateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingCsvImportValidateResponse>> {
    if (requestParameters.createListingCsvImportCommitRequest === null || requestParameters.createListingCsvImportCommitRequest === undefined) {
      throw new runtime.RequiredError('createListingCsvImportCommitRequest','Required parameter requestParameters.createListingCsvImportCommitRequest was null or undefined when calling createListingCsvImportValidate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/csv/import/validate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingCsvImportCommitRequestToJSON(requestParameters.createListingCsvImportCommitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingCsvImportValidateResponseFromJSON(jsonValue));
  }

  /**
   * Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.
   */
  async createListingCsvImportValidate(requestParameters: CreateListingCsvImportValidateRequest, initOverrides?: RequestInit): Promise<CreateListingCsvImportValidateResponse> {
    const response = await this.createListingCsvImportValidateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns { saleId, platform, code, message }: `pending` when the delist was sent again, `already_delisted` when the listing is no longer live there. 404 `not_found` without that outcome; 409 `conflict` when it did not fail.
   * Retry a sale\'s failed delist on one marketplace.
   */
  async createListingDelistOutcomeRetryRaw(requestParameters: CreateListingDelistOutcomeRetryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingDelistOutcomeRetryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingDelistOutcomeRetry.');
    }

    if (requestParameters.createListingDelistOutcomeRetryRequest === null || requestParameters.createListingDelistOutcomeRetryRequest === undefined) {
      throw new runtime.RequiredError('createListingDelistOutcomeRetryRequest','Required parameter requestParameters.createListingDelistOutcomeRetryRequest was null or undefined when calling createListingDelistOutcomeRetry.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/delist-outcomes/{id}/retry`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingDelistOutcomeRetryRequestToJSON(requestParameters.createListingDelistOutcomeRetryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingDelistOutcomeRetryResponseFromJSON(jsonValue));
  }

  /**
   * Returns { saleId, platform, code, message }: `pending` when the delist was sent again, `already_delisted` when the listing is no longer live there. 404 `not_found` without that outcome; 409 `conflict` when it did not fail.
   * Retry a sale\'s failed delist on one marketplace.
   */
  async createListingDelistOutcomeRetry(requestParameters: CreateListingDelistOutcomeRetryOperationRequest, initOverrides?: RequestInit): Promise<CreateListingDelistOutcomeRetryResponse> {
    const response = await this.createListingDelistOutcomeRetryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Resolve a detected marketplace-drift discrepancy: accept the platform value, push ours back, relist to apply it, or dismiss.
   */
  async createListingDiscrepancyResolveRaw(requestParameters: CreateListingDiscrepancyResolveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingDiscrepancyResolveResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingDiscrepancyResolve.');
    }

    if (requestParameters.discrepancyId === null || requestParameters.discrepancyId === undefined) {
      throw new runtime.RequiredError('discrepancyId','Required parameter requestParameters.discrepancyId was null or undefined when calling createListingDiscrepancyResolve.');
    }

    if (requestParameters.createListingDiscrepancyResolveRequest === null || requestParameters.createListingDiscrepancyResolveRequest === undefined) {
      throw new runtime.RequiredError('createListingDiscrepancyResolveRequest','Required parameter requestParameters.createListingDiscrepancyResolveRequest was null or undefined when calling createListingDiscrepancyResolve.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/discrepancies/{discrepancyId}/resolve`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"discrepancyId"}}`, encodeURIComponent(String(requestParameters.discrepancyId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingDiscrepancyResolveRequestToJSON(requestParameters.createListingDiscrepancyResolveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingDiscrepancyResolveResponseFromJSON(jsonValue));
  }

  /**
   * Resolve a detected marketplace-drift discrepancy: accept the platform value, push ours back, relist to apply it, or dismiss.
   */
  async createListingDiscrepancyResolve(requestParameters: CreateListingDiscrepancyResolveOperationRequest, initOverrides?: RequestInit): Promise<CreateListingDiscrepancyResolveResponse> {
    const response = await this.createListingDiscrepancyResolveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Copy a listing into 1-50 new drafts titled like the original (no \"[COPY]\" suffix; `duplicatedFromId` links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).
   */
  async createListingDuplicateRaw(requestParameters: CreateListingDuplicateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingDuplicateResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingDuplicate.');
    }

    if (requestParameters.createListingDuplicateRequest === null || requestParameters.createListingDuplicateRequest === undefined) {
      throw new runtime.RequiredError('createListingDuplicateRequest','Required parameter requestParameters.createListingDuplicateRequest was null or undefined when calling createListingDuplicate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/duplicate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingDuplicateRequestToJSON(requestParameters.createListingDuplicateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingDuplicateResponseFromJSON(jsonValue));
  }

  /**
   * Copy a listing into 1-50 new drafts titled like the original (no \"[COPY]\" suffix; `duplicatedFromId` links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).
   */
  async createListingDuplicate(requestParameters: CreateListingDuplicateOperationRequest, initOverrides?: RequestInit): Promise<CreateListingDuplicateResponse> {
    const response = await this.createListingDuplicateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Attach a real platform listing to this listing by pasting its live URL.
   */
  async createListingImportByUrlRaw(requestParameters: CreateListingImportByUrlOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingImportByUrlResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingImportByUrl.');
    }

    if (requestParameters.createListingImportByUrlRequest === null || requestParameters.createListingImportByUrlRequest === undefined) {
      throw new runtime.RequiredError('createListingImportByUrlRequest','Required parameter requestParameters.createListingImportByUrlRequest was null or undefined when calling createListingImportByUrl.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/import-by-url`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingImportByUrlRequestToJSON(requestParameters.createListingImportByUrlRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingImportByUrlResponseFromJSON(jsonValue));
  }

  /**
   * Attach a real platform listing to this listing by pasting its live URL.
   */
  async createListingImportByUrl(requestParameters: CreateListingImportByUrlOperationRequest, initOverrides?: RequestInit): Promise<CreateListingImportByUrlResponse> {
    const response = await this.createListingImportByUrlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns { key, until } (until null = for good). The issue leaves the queue while it lasts.
   * Dismiss a listing issue for 7 or 30 days, or for good.
   */
  async createListingIssueDismissRaw(requestParameters: CreateListingIssueDismissOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingIssueDismissResponse>> {
    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling createListingIssueDismiss.');
    }

    if (requestParameters.createListingIssueDismissRequest === null || requestParameters.createListingIssueDismissRequest === undefined) {
      throw new runtime.RequiredError('createListingIssueDismissRequest','Required parameter requestParameters.createListingIssueDismissRequest was null or undefined when calling createListingIssueDismiss.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/issues/{key}/dismiss`.replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingIssueDismissRequestToJSON(requestParameters.createListingIssueDismissRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingIssueDismissResponseFromJSON(jsonValue));
  }

  /**
   * Returns { key, until } (until null = for good). The issue leaves the queue while it lasts.
   * Dismiss a listing issue for 7 or 30 days, or for good.
   */
  async createListingIssueDismiss(requestParameters: CreateListingIssueDismissOperationRequest, initOverrides?: RequestInit): Promise<CreateListingIssueDismissResponse> {
    const response = await this.createListingIssueDismissRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * delist (sold_but_live, partially_delisted), push_quantity, apply_price (the suggested price), retry_publish, check_status or link_inventory. Returns { key, verb, status, message, bulkJobId }: status `queued` (sent to the marketplace), `done` or `cleared` (nothing left to fix). 400 `manual_fix` for add_sku.
   * Run a listing issue\'s one-click fix.
   */
  async createListingIssueFixRaw(requestParameters: CreateListingIssueFixRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingIssueFixResponse>> {
    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling createListingIssueFix.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/issues/{key}/fix`.replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingIssueFixResponseFromJSON(jsonValue));
  }

  /**
   * delist (sold_but_live, partially_delisted), push_quantity, apply_price (the suggested price), retry_publish, check_status or link_inventory. Returns { key, verb, status, message, bulkJobId }: status `queued` (sent to the marketplace), `done` or `cleared` (nothing left to fix). 400 `manual_fix` for add_sku.
   * Run a listing issue\'s one-click fix.
   */
  async createListingIssueFix(requestParameters: CreateListingIssueFixRequest, initOverrides?: RequestInit): Promise<CreateListingIssueFixResponse> {
    const response = await this.createListingIssueFixRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Auto-fill empty fields on one platform tab from the master listing + AI/deterministic taxonomy resolution.
   */
  async createListingMagicFillRaw(requestParameters: CreateListingMagicFillOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingMagicFillResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingMagicFill.');
    }

    if (requestParameters.createListingMagicFillRequest === null || requestParameters.createListingMagicFillRequest === undefined) {
      throw new runtime.RequiredError('createListingMagicFillRequest','Required parameter requestParameters.createListingMagicFillRequest was null or undefined when calling createListingMagicFill.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/magic-fill`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingMagicFillRequestToJSON(requestParameters.createListingMagicFillRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingMagicFillResponseFromJSON(jsonValue));
  }

  /**
   * Auto-fill empty fields on one platform tab from the master listing + AI/deterministic taxonomy resolution.
   */
  async createListingMagicFill(requestParameters: CreateListingMagicFillOperationRequest, initOverrides?: RequestInit): Promise<CreateListingMagicFillResponse> {
    const response = await this.createListingMagicFillRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pass `listingIds` (up to 200), or describe the item with `categoryId` (master category), `brand` and `price` (major units); `platforms` narrows the marketplaces (default: every one you are connected to). Each row: `listPriceCents` (per-platform override, else your price rules), `feeCents` and `feeSource` (schedule | history | flat), `estNetCents`, your `medianDaysToSell` and 30-day `sellThrough` there over the last 365 days for that category/brand, `sampleSize`, `estimated` (the segment had fewer than 5 sales there, so your overall figures were used), `score`, `recommended` (top 3) and a plain-words `reason`. Best first. A listingIds set with none of yours is a 404.
   * Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.
   */
  async createListingMarketplaceFitRaw(requestParameters: CreateListingMarketplaceFitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingMarketplaceFitResponse>> {
    if (requestParameters.createListingMarketplaceFitRequest === null || requestParameters.createListingMarketplaceFitRequest === undefined) {
      throw new runtime.RequiredError('createListingMarketplaceFitRequest','Required parameter requestParameters.createListingMarketplaceFitRequest was null or undefined when calling createListingMarketplaceFit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/marketplace-fit`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingMarketplaceFitRequestToJSON(requestParameters.createListingMarketplaceFitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingMarketplaceFitResponseFromJSON(jsonValue));
  }

  /**
   * Pass `listingIds` (up to 200), or describe the item with `categoryId` (master category), `brand` and `price` (major units); `platforms` narrows the marketplaces (default: every one you are connected to). Each row: `listPriceCents` (per-platform override, else your price rules), `feeCents` and `feeSource` (schedule | history | flat), `estNetCents`, your `medianDaysToSell` and 30-day `sellThrough` there over the last 365 days for that category/brand, `sampleSize`, `estimated` (the segment had fewer than 5 sales there, so your overall figures were used), `score`, `recommended` (top 3) and a plain-words `reason`. Best first. A listingIds set with none of yours is a 404.
   * Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.
   */
  async createListingMarketplaceFit(requestParameters: CreateListingMarketplaceFitOperationRequest, initOverrides?: RequestInit): Promise<CreateListingMarketplaceFitResponse> {
    const response = await this.createListingMarketplaceFitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Merge the same item listed on different marketplaces into one listing; all stay live.
   */
  async createListingMergeRaw(requestParameters: CreateListingMergeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingMergeResponse>> {
    if (requestParameters.createListingMergeRequest === null || requestParameters.createListingMergeRequest === undefined) {
      throw new runtime.RequiredError('createListingMergeRequest','Required parameter requestParameters.createListingMergeRequest was null or undefined when calling createListingMerge.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/merge`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingMergeRequestToJSON(requestParameters.createListingMergeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingMergeResponseFromJSON(jsonValue));
  }

  /**
   * Merge the same item listed on different marketplaces into one listing; all stay live.
   */
  async createListingMerge(requestParameters: CreateListingMergeOperationRequest, initOverrides?: RequestInit): Promise<CreateListingMergeResponse> {
    const response = await this.createListingMergeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan\'s monthly photo edits (failed photos are free). Returns a jobId to poll.
   */
  async createListingPhotoCleanupRaw(requestParameters: CreateListingPhotoCleanupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPhotoCleanupResponse>> {
    if (requestParameters.createListingPhotoCleanupRequest === null || requestParameters.createListingPhotoCleanupRequest === undefined) {
      throw new runtime.RequiredError('createListingPhotoCleanupRequest','Required parameter requestParameters.createListingPhotoCleanupRequest was null or undefined when calling createListingPhotoCleanup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/photos/cleanup`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingPhotoCleanupRequestToJSON(requestParameters.createListingPhotoCleanupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPhotoCleanupResponseFromJSON(jsonValue));
  }

  /**
   * Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan\'s monthly photo edits (failed photos are free). Returns a jobId to poll.
   */
  async createListingPhotoCleanup(requestParameters: CreateListingPhotoCleanupOperationRequest, initOverrides?: RequestInit): Promise<CreateListingPhotoCleanupResponse> {
    const response = await this.createListingPhotoCleanupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Put back the photo a cleanup replaced (409 when the edited photo is no longer on the listing).
   */
  async createListingPhotoVariantRevertRaw(requestParameters: CreateListingPhotoVariantRevertRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPhotoVariantRevertResponse>> {
    if (requestParameters.variantId === null || requestParameters.variantId === undefined) {
      throw new runtime.RequiredError('variantId','Required parameter requestParameters.variantId was null or undefined when calling createListingPhotoVariantRevert.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/photos/variants/{variantId}/revert`.replace(`{${"variantId"}}`, encodeURIComponent(String(requestParameters.variantId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPhotoVariantRevertResponseFromJSON(jsonValue));
  }

  /**
   * Put back the photo a cleanup replaced (409 when the edited photo is no longer on the listing).
   */
  async createListingPhotoVariantRevert(requestParameters: CreateListingPhotoVariantRevertRequest, initOverrides?: RequestInit): Promise<CreateListingPhotoVariantRevertResponse> {
    const response = await this.createListingPhotoVariantRevertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Exactly one of: `{ listingIds, generate: { fields: [title, description, specifics, tags], instructions? } }` (the AI writes each listing in the background: 202 with `status: generating`, poll GET /:id), `{ items: [{ listingId, field, after }] }` (fields: title, description, price, condition, brand, size, colors, tags) or `{ rows }` (a bulk-update rows body with \"set\" ops only). Values equal to the listing\'s are dropped; ones the store\'s automation guardrails stop are `blocked` with a `reason`. 400 `ai_key_required` without a usable AI key, `proposal_not_stageable` for an op that is not a \"set\".
   * Propose listing changes for review.
   */
  async createListingProposalRaw(requestParameters: CreateListingProposalOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListingProposalResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/proposals`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingProposalRequestToJSON(requestParameters.createListingProposalRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListingProposalResponseFromJSON(jsonValue));
  }

  /**
   * Exactly one of: `{ listingIds, generate: { fields: [title, description, specifics, tags], instructions? } }` (the AI writes each listing in the background: 202 with `status: generating`, poll GET /:id), `{ items: [{ listingId, field, after }] }` (fields: title, description, price, condition, brand, size, colors, tags) or `{ rows }` (a bulk-update rows body with \"set\" ops only). Values equal to the listing\'s are dropped; ones the store\'s automation guardrails stop are `blocked` with a `reason`. 400 `ai_key_required` without a usable AI key, `proposal_not_stageable` for an op that is not a \"set\".
   * Propose listing changes for review.
   */
  async createListingProposal(requestParameters: CreateListingProposalOperationRequest = {}, initOverrides?: RequestInit): Promise<ListingProposalResponse> {
    const response = await this.createListingProposalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Writes the chosen pending items (`itemIds`, or `all: true`) to the listings and pushes them to the marketplaces. An item whose listing changed since it was proposed, or that the guardrails stop, is `blocked` instead. Returns `proposal`, `applied`, `blocked`, `failed` and `changeSetId` (undo it with POST /v1/listings/change-sets/:id/revert). 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.
   * Approve proposed changes.
   */
  async createListingProposalApplyRaw(requestParameters: CreateListingProposalApplyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingProposalApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingProposalApply.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/proposals/{id}/apply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingProposalApplyRequestToJSON(requestParameters.createListingProposalApplyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingProposalApplyResponseFromJSON(jsonValue));
  }

  /**
   * Writes the chosen pending items (`itemIds`, or `all: true`) to the listings and pushes them to the marketplaces. An item whose listing changed since it was proposed, or that the guardrails stop, is `blocked` instead. Returns `proposal`, `applied`, `blocked`, `failed` and `changeSetId` (undo it with POST /v1/listings/change-sets/:id/revert). 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.
   * Approve proposed changes.
   */
  async createListingProposalApply(requestParameters: CreateListingProposalApplyOperationRequest, initOverrides?: RequestInit): Promise<CreateListingProposalApplyResponse> {
    const response = await this.createListingProposalApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The AI writes the chosen pending items (`itemIds`; none = every pending one, at most 25 listings) again following `instructions`. Each counts as one AI enhancement. 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.
   * Rewrite proposed changes with a new instruction.
   */
  async createListingProposalRegenerateRaw(requestParameters: CreateListingProposalRegenerateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListingProposalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingProposalRegenerate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/proposals/{id}/regenerate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingProposalRegenerateRequestToJSON(requestParameters.createListingProposalRegenerateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListingProposalResponseFromJSON(jsonValue));
  }

  /**
   * The AI writes the chosen pending items (`itemIds`; none = every pending one, at most 25 listings) again following `instructions`. Each counts as one AI enhancement. 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.
   * Rewrite proposed changes with a new instruction.
   */
  async createListingProposalRegenerate(requestParameters: CreateListingProposalRegenerateOperationRequest, initOverrides?: RequestInit): Promise<ListingProposalResponse> {
    const response = await this.createListingProposalRegenerateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rejects the chosen pending items (`itemIds`; none = every pending item). Nothing is written. 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.
   * Reject proposed changes.
   */
  async createListingProposalRejectRaw(requestParameters: CreateListingProposalRejectRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListingProposalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingProposalReject.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/proposals/{id}/reject`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryCsvExportRequestToJSON(requestParameters.createInventoryCsvExportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListingProposalResponseFromJSON(jsonValue));
  }

  /**
   * Rejects the chosen pending items (`itemIds`; none = every pending item). Nothing is written. 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.
   * Reject proposed changes.
   */
  async createListingProposalReject(requestParameters: CreateListingProposalRejectRequest, initOverrides?: RequestInit): Promise<ListingProposalResponse> {
    const response = await this.createListingProposalRejectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Moves a failed task to `done` as `discarded`; nothing is sent to the marketplace. 404 for a task that is not yours; 409 for one that is not failed or was already retried or discarded.
   * Discard a failed publish task.
   */
  async createListingPublishTaskDiscardRaw(requestParameters: CreateListingPublishTaskDiscardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPublishTaskDiscardResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingPublishTaskDiscard.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/publish-tasks/{id}/discard`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPublishTaskDiscardResponseFromJSON(jsonValue));
  }

  /**
   * Moves a failed task to `done` as `discarded`; nothing is sent to the marketplace. 404 for a task that is not yours; 409 for one that is not failed or was already retried or discarded.
   * Discard a failed publish task.
   */
  async createListingPublishTaskDiscard(requestParameters: CreateListingPublishTaskDiscardRequest, initOverrides?: RequestInit): Promise<CreateListingPublishTaskDiscardResponse> {
    const response = await this.createListingPublishTaskDiscardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ taskIds: uuid[] (1-200), confirmOverFreeQuota? }`. Returns `{ retried: [{ taskId, bulkJobId }], skipped: [{ taskId, reason }] }`: a task that is not failed, already live on the marketplace, or refused by a plan or marketplace limit is skipped with the reason, never an error for the whole call.
   * Retry failed publish tasks.
   */
  async createListingPublishTaskRetryRaw(requestParameters: CreateListingPublishTaskRetryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPublishTaskRetryResponse>> {
    if (requestParameters.createListingPublishTaskRetryRequest === null || requestParameters.createListingPublishTaskRetryRequest === undefined) {
      throw new runtime.RequiredError('createListingPublishTaskRetryRequest','Required parameter requestParameters.createListingPublishTaskRetryRequest was null or undefined when calling createListingPublishTaskRetry.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/publish-tasks/retry`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingPublishTaskRetryRequestToJSON(requestParameters.createListingPublishTaskRetryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPublishTaskRetryResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ taskIds: uuid[] (1-200), confirmOverFreeQuota? }`. Returns `{ retried: [{ taskId, bulkJobId }], skipped: [{ taskId, reason }] }`: a task that is not failed, already live on the marketplace, or refused by a plan or marketplace limit is skipped with the reason, never an error for the whole call.
   * Retry failed publish tasks.
   */
  async createListingPublishTaskRetry(requestParameters: CreateListingPublishTaskRetryOperationRequest, initOverrides?: RequestInit): Promise<CreateListingPublishTaskRetryResponse> {
    const response = await this.createListingPublishTaskRetryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Puts the listing back to how it was before that revision: every field it or a later revision changed. 400 `revision_nothing_to_restore` when the listing already matches.
   * Restore a listing to an earlier version.
   */
  async createListingRevisionRestoreRaw(requestParameters: CreateListingRevisionRestoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingChangeSetRevertResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingRevisionRestore.');
    }

    if (requestParameters.revisionId === null || requestParameters.revisionId === undefined) {
      throw new runtime.RequiredError('revisionId','Required parameter requestParameters.revisionId was null or undefined when calling createListingRevisionRestore.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/revisions/{revisionId}/restore`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"revisionId"}}`, encodeURIComponent(String(requestParameters.revisionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingChangeSetRevertResponseFromJSON(jsonValue));
  }

  /**
   * Puts the listing back to how it was before that revision: every field it or a later revision changed. 400 `revision_nothing_to_restore` when the listing already matches.
   * Restore a listing to an earlier version.
   */
  async createListingRevisionRestore(requestParameters: CreateListingRevisionRestoreRequest, initOverrides?: RequestInit): Promise<CreateListingChangeSetRevertResponse> {
    const response = await this.createListingRevisionRestoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `verb` publish (default), delist or relist. mode `at`: every listing at `at`. mode `drip`: `perDay` a day from `startAt`, or spread across `times` (\"HH:MM\" in `tz`) each day. publish: `platforms` = where to publish (omitted = keep the ones booked); new marketplaces pass the plan, the monthly crosspost cap and the fee check (`confirmOverFreeQuota`). delist / relist: `platforms` omitted = every marketplace it is live on. Booking a listing again moves it. Returns { verb, scheduled, skipped[], firstAt, lastAt, days, message }.
   * Schedule a publish, delist or relist of listings for a time, or on a drip over days.
   */
  async createListingScheduleRaw(requestParameters: CreateListingScheduleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingScheduleResponse>> {
    if (requestParameters.createListingScheduleRequest === null || requestParameters.createListingScheduleRequest === undefined) {
      throw new runtime.RequiredError('createListingScheduleRequest','Required parameter requestParameters.createListingScheduleRequest was null or undefined when calling createListingSchedule.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/schedule`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingScheduleRequestToJSON(requestParameters.createListingScheduleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingScheduleResponseFromJSON(jsonValue));
  }

  /**
   * `verb` publish (default), delist or relist. mode `at`: every listing at `at`. mode `drip`: `perDay` a day from `startAt`, or spread across `times` (\"HH:MM\" in `tz`) each day. publish: `platforms` = where to publish (omitted = keep the ones booked); new marketplaces pass the plan, the monthly crosspost cap and the fee check (`confirmOverFreeQuota`). delist / relist: `platforms` omitted = every marketplace it is live on. Booking a listing again moves it. Returns { verb, scheduled, skipped[], firstAt, lastAt, days, message }.
   * Schedule a publish, delist or relist of listings for a time, or on a drip over days.
   */
  async createListingSchedule(requestParameters: CreateListingScheduleOperationRequest, initOverrides?: RequestInit): Promise<CreateListingScheduleResponse> {
    const response = await this.createListingScheduleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn a request in words (\"sold Nike over $50 this month\") into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in `dropped`.
   */
  async createListingSearchParseRaw(requestParameters: CreateListingSearchParseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingSearchParseResponse>> {
    if (requestParameters.createListingSearchParseRequest === null || requestParameters.createListingSearchParseRequest === undefined) {
      throw new runtime.RequiredError('createListingSearchParseRequest','Required parameter requestParameters.createListingSearchParseRequest was null or undefined when calling createListingSearchParse.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/search/parse`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingSearchParseRequestToJSON(requestParameters.createListingSearchParseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingSearchParseResponseFromJSON(jsonValue));
  }

  /**
   * Turn a request in words (\"sold Nike over $50 this month\") into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in `dropped`.
   */
  async createListingSearchParse(requestParameters: CreateListingSearchParseOperationRequest, initOverrides?: RequestInit): Promise<CreateListingSearchParseResponse> {
    const response = await this.createListingSearchParseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add and/or remove tags on many listings (yours only; max 30 tags a listing, 40 chars a tag). `dryRun` reports what would change.
   */
  async createListingTagBulkRaw(requestParameters: CreateListingTagBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingTagBulkResponse>> {
    if (requestParameters.createListingTagBulkRequest === null || requestParameters.createListingTagBulkRequest === undefined) {
      throw new runtime.RequiredError('createListingTagBulkRequest','Required parameter requestParameters.createListingTagBulkRequest was null or undefined when calling createListingTagBulk.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/tags/bulk`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingTagBulkRequestToJSON(requestParameters.createListingTagBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingTagBulkResponseFromJSON(jsonValue));
  }

  /**
   * Add and/or remove tags on many listings (yours only; max 30 tags a listing, 40 chars a tag). `dryRun` reports what would change.
   */
  async createListingTagBulk(requestParameters: CreateListingTagBulkOperationRequest, initOverrides?: RequestInit): Promise<CreateListingTagBulkResponse> {
    const response = await this.createListingTagBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a tag on every listing; merges into `to` when it already exists.
   */
  async createListingTagRenameRaw(requestParameters: CreateListingTagRenameOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingTagRenameResponse>> {
    if (requestParameters.createListingTagRenameRequest === null || requestParameters.createListingTagRenameRequest === undefined) {
      throw new runtime.RequiredError('createListingTagRenameRequest','Required parameter requestParameters.createListingTagRenameRequest was null or undefined when calling createListingTagRename.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/tags/rename`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingTagRenameRequestToJSON(requestParameters.createListingTagRenameRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingTagRenameResponseFromJSON(jsonValue));
  }

  /**
   * Rename a tag on every listing; merges into `to` when it already exists.
   */
  async createListingTagRename(requestParameters: CreateListingTagRenameOperationRequest, initOverrides?: RequestInit): Promise<CreateListingTagRenameResponse> {
    const response = await this.createListingTagRenameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Clears its scheduled publish (a draft stays a draft) and cancels its pending delist / relist. `verb` or `actionId` clears only that booking. Returns { listingId, cleared, message }.
   * Take a listing off the scheduled queue.
   */
  async createListingUnscheduleRaw(requestParameters: CreateListingUnscheduleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingUnscheduleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingUnschedule.');
    }

    if (requestParameters.createListingUnscheduleRequest === null || requestParameters.createListingUnscheduleRequest === undefined) {
      throw new runtime.RequiredError('createListingUnscheduleRequest','Required parameter requestParameters.createListingUnscheduleRequest was null or undefined when calling createListingUnschedule.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/unschedule`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingUnscheduleRequestToJSON(requestParameters.createListingUnscheduleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingUnscheduleResponseFromJSON(jsonValue));
  }

  /**
   * Clears its scheduled publish (a draft stays a draft) and cancels its pending delist / relist. `verb` or `actionId` clears only that booking. Returns { listingId, cleared, message }.
   * Take a listing off the scheduled queue.
   */
  async createListingUnschedule(requestParameters: CreateListingUnscheduleOperationRequest, initOverrides?: RequestInit): Promise<CreateListingUnscheduleResponse> {
    const response = await this.createListingUnscheduleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body: { title?, description?, tags?, brand?, platforms? (marketplace ids; omitted = only the rules that apply everywhere, reported as \"all\"), overrides? ({ <platform>: { title?, description?, tags?, brand? } }, checked instead for that marketplace) }. Returns `blocked` (marketplaces a block hit stops) and `results` [{ platform, blocked, reason, hits: [{ ruleId, pattern, match, field, tagIndex?, start, end, severity, note }] }]. Nothing is saved.
   * Check a listing\'s words against the store\'s word alerts.
   */
  async createListingWordCheckRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingWordCheckResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/word-check`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingWordCheckResponseFromJSON(jsonValue));
  }

  /**
   * Body: { title?, description?, tags?, brand?, platforms? (marketplace ids; omitted = only the rules that apply everywhere, reported as \"all\"), overrides? ({ <platform>: { title?, description?, tags?, brand? } }, checked instead for that marketplace) }. Returns `blocked` (marketplaces a block hit stops) and `results` [{ platform, blocked, reason, hits: [{ ruleId, pattern, match, field, tagIndex?, start, end, severity, note }] }]. Nothing is saved.
   * Check a listing\'s words against the store\'s word alerts.
   */
  async createListingWordCheck(initOverrides?: RequestInit): Promise<CreateListingWordCheckResponse> {
    const response = await this.createListingWordCheckRaw(initOverrides);
    return await response.value();
  }

  /**
   * Body: { platform? (a marketplace id or \"all\", default all), pattern (≤ 200 characters), match? (word: the whole word or phrase, any case | regex: your own pattern, any case), fields? (title, description, tags, brand; [] = all), severity? (warn | block: a block hit stops that marketplace\'s publish), note?, enabled? }. A regex that matches empty text or nests repeats is a 400. Returns the rule.
   * Add a word alert to the store.
   */
  async createListingWordRuleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingWordRuleResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listing-word-rules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingWordRuleResponseFromJSON(jsonValue));
  }

  /**
   * Body: { platform? (a marketplace id or \"all\", default all), pattern (≤ 200 characters), match? (word: the whole word or phrase, any case | regex: your own pattern, any case), fields? (title, description, tags, brand; [] = all), severity? (warn | block: a block hit stops that marketplace\'s publish), note?, enabled? }. A regex that matches empty text or nests repeats is a 400. Returns the rule.
   * Add a word alert to the store.
   */
  async createListingWordRule(initOverrides?: RequestInit): Promise<CreateListingWordRuleResponse> {
    const response = await this.createListingWordRuleRaw(initOverrides);
    return await response.value();
  }

  /**
   * Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.
   */
  async createLiveDestinationRaw(requestParameters: CreateLiveDestinationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LiveDestinationResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live/destinations`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLiveDestinationRequestToJSON(requestParameters.createLiveDestinationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LiveDestinationResponseFromJSON(jsonValue));
  }

  /**
   * Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.
   */
  async createLiveDestination(requestParameters: CreateLiveDestinationOperationRequest = {}, initOverrides?: RequestInit): Promise<LiveDestinationResponse> {
    const response = await this.createLiveDestinationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Test a simulcast destination: connects to its server (TLS for rtmps) and saves the result as lastTestOk / lastTestError. Does not send the stream key or any video.
   */
  async createLiveDestinationTestRaw(requestParameters: CreateLiveDestinationTestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LiveDestinationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveDestinationTest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live/destinations/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LiveDestinationResponseFromJSON(jsonValue));
  }

  /**
   * Test a simulcast destination: connects to its server (TLS for rtmps) and saves the result as lastTestOk / lastTestError. Does not send the stream key or any video.
   */
  async createLiveDestinationTest(requestParameters: CreateLiveDestinationTestRequest, initOverrides?: RequestInit): Promise<LiveDestinationResponse> {
    const response = await this.createLiveDestinationTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); `fromVault` names those that ship from your Crossly vault.
   */
  async createLiveStreamRaw(requestParameters: CreateLiveStreamOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LiveStreamResponse>> {
    if (requestParameters.createLiveStreamRequest === null || requestParameters.createLiveStreamRequest === undefined) {
      throw new runtime.RequiredError('createLiveStreamRequest','Required parameter requestParameters.createLiveStreamRequest was null or undefined when calling createLiveStream.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLiveStreamRequestToJSON(requestParameters.createLiveStreamRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LiveStreamResponseFromJSON(jsonValue));
  }

  /**
   * Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); `fromVault` names those that ship from your Crossly vault.
   */
  async createLiveStream(requestParameters: CreateLiveStreamOperationRequest, initOverrides?: RequestInit): Promise<LiveStreamResponse> {
    const response = await this.createLiveStreamRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.
   */
  async createLiveStreamClipRaw(requestParameters: CreateLiveStreamClipOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLiveStreamClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveStreamClip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/clips`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLiveStreamClipRequestToJSON(requestParameters.createLiveStreamClipRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLiveStreamClipResponseFromJSON(jsonValue));
  }

  /**
   * Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.
   */
  async createLiveStreamClip(requestParameters: CreateLiveStreamClipOperationRequest, initOverrides?: RequestInit): Promise<CreateLiveStreamClipResponse> {
    const response = await this.createLiveStreamClipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The show’s video connection, minted on first call and identical after: RTMP(S) server + stream key, SRT URL, WHIP URL for browser publishing (null where the ingest has none) and the HLS playback URL. configured=false (with a reason) when the deployment has no streaming provider.
   */
  async createLiveStreamConnectionRaw(requestParameters: CreateLiveStreamConnectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLiveStreamConnectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveStreamConnection.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/connection`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLiveStreamConnectionResponseFromJSON(jsonValue));
  }

  /**
   * The show’s video connection, minted on first call and identical after: RTMP(S) server + stream key, SRT URL, WHIP URL for browser publishing (null where the ingest has none) and the HLS playback URL. configured=false (with a reason) when the deployment has no streaming provider.
   */
  async createLiveStreamConnection(requestParameters: CreateLiveStreamConnectionRequest, initOverrides?: RequestInit): Promise<CreateLiveStreamConnectionResponse> {
    const response = await this.createLiveStreamConnectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace the show’s stream key (e.g. after it was shown on screen). Refused while the show is live.
   */
  async createLiveStreamConnectionRotateRaw(requestParameters: CreateLiveStreamConnectionRotateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLiveStreamConnectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveStreamConnectionRotate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/connection/rotate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLiveStreamConnectionResponseFromJSON(jsonValue));
  }

  /**
   * Replace the show’s stream key (e.g. after it was shown on screen). Refused while the show is live.
   */
  async createLiveStreamConnectionRotate(requestParameters: CreateLiveStreamConnectionRotateRequest, initOverrides?: RequestInit): Promise<CreateLiveStreamConnectionResponse> {
    const response = await this.createLiveStreamConnectionRotateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * End the show. Idempotent.
   */
  async createLiveStreamEndRaw(requestParameters: CreateLiveStreamEndRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LiveStreamResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveStreamEnd.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/end`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LiveStreamResponseFromJSON(jsonValue));
  }

  /**
   * End the show. Idempotent.
   */
  async createLiveStreamEnd(requestParameters: CreateLiveStreamEndRequest, initOverrides?: RequestInit): Promise<LiveStreamResponse> {
    const response = await this.createLiveStreamEndRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.
   */
  async createLiveStreamNextLineupRaw(requestParameters: CreateLiveStreamNextLineupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLiveStreamNextLineupResponse>> {
    if (requestParameters.createLiveStreamNextLineupRequest === null || requestParameters.createLiveStreamNextLineupRequest === undefined) {
      throw new runtime.RequiredError('createLiveStreamNextLineupRequest','Required parameter requestParameters.createLiveStreamNextLineupRequest was null or undefined when calling createLiveStreamNextLineup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/next/lineup`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLiveStreamNextLineupRequestToJSON(requestParameters.createLiveStreamNextLineupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLiveStreamNextLineupResponseFromJSON(jsonValue));
  }

  /**
   * Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.
   */
  async createLiveStreamNextLineup(requestParameters: CreateLiveStreamNextLineupOperationRequest, initOverrides?: RequestInit): Promise<CreateLiveStreamNextLineupResponse> {
    const response = await this.createLiveStreamNextLineupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pin one of your live NFT launches on your live show; viewers mint it from the stream. Returns `{ ok }`.
   */
  async createLiveStreamPinLaunchRaw(requestParameters: CreateLiveStreamPinLaunchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveStreamPinLaunch.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/pin-launch`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Pin one of your live NFT launches on your live show; viewers mint it from the stream. Returns `{ ok }`.
   */
  async createLiveStreamPinLaunch(requestParameters: CreateLiveStreamPinLaunchRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createLiveStreamPinLaunchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Go live: the show’s status becomes live and followers are notified once. Idempotent while live; refused once ended.
   */
  async createLiveStreamStartRaw(requestParameters: CreateLiveStreamStartRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LiveStreamResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveStreamStart.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/start`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LiveStreamResponseFromJSON(jsonValue));
  }

  /**
   * Go live: the show’s status becomes live and followers are notified once. Idempotent while live; refused once ended.
   */
  async createLiveStreamStart(requestParameters: CreateLiveStreamStartRequest, initOverrides?: RequestInit): Promise<LiveStreamResponse> {
    const response = await this.createLiveStreamStartRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).
   */
  async createPassportRaw(requestParameters: CreatePassportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PassportResponse>> {
    if (requestParameters.createPassportRequest === null || requestParameters.createPassportRequest === undefined) {
      throw new runtime.RequiredError('createPassportRequest','Required parameter requestParameters.createPassportRequest was null or undefined when calling createPassport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePassportRequestToJSON(requestParameters.createPassportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PassportResponseFromJSON(jsonValue));
  }

  /**
   * Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).
   */
  async createPassport(requestParameters: CreatePassportOperationRequest, initOverrides?: RequestInit): Promise<PassportResponse> {
    const response = await this.createPassportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.
   */
  async createPassportDraftRaw(requestParameters: CreatePassportDraftOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PassportDraftResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/drafts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePassportDraftRequestToJSON(requestParameters.createPassportDraftRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PassportDraftResponseFromJSON(jsonValue));
  }

  /**
   * Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.
   */
  async createPassportDraft(requestParameters: CreatePassportDraftOperationRequest = {}, initOverrides?: RequestInit): Promise<PassportDraftResponse> {
    const response = await this.createPassportDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.
   */
  async createPassportDraftActivateRaw(requestParameters: CreatePassportDraftActivateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PassportDraftResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPassportDraftActivate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/drafts/{id}/activate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PassportDraftResponseFromJSON(jsonValue));
  }

  /**
   * Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.
   */
  async createPassportDraftActivate(requestParameters: CreatePassportDraftActivateRequest, initOverrides?: RequestInit): Promise<PassportDraftResponse> {
    const response = await this.createPassportDraftActivateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A link (and its QR as SVG) any phone opens with no sign-in to add photos, serials and NFC tags to this draft. Open 30 minutes after its last use, 4 hours at most; minting a new one closes the old.
   */
  async createPassportDraftCaptureLinkRaw(requestParameters: CreatePassportDraftCaptureLinkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePassportDraftCaptureLinkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPassportDraftCaptureLink.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/drafts/{id}/capture-link`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePassportDraftCaptureLinkResponseFromJSON(jsonValue));
  }

  /**
   * A link (and its QR as SVG) any phone opens with no sign-in to add photos, serials and NFC tags to this draft. Open 30 minutes after its last use, 4 hours at most; minting a new one closes the old.
   */
  async createPassportDraftCaptureLink(requestParameters: CreatePassportDraftCaptureLinkRequest, initOverrides?: RequestInit): Promise<CreatePassportDraftCaptureLinkResponse> {
    const response = await this.createPassportDraftCaptureLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.
   */
  async createPassportPrintRaw(requestParameters: CreatePassportPrintOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePassportPrintResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/print`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePassportPrintRequestToJSON(requestParameters.createPassportPrintRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePassportPrintResponseFromJSON(jsonValue));
  }

  /**
   * Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.
   */
  async createPassportPrint(requestParameters: CreatePassportPrintOperationRequest = {}, initOverrides?: RequestInit): Promise<CreatePassportPrintResponse> {
    const response = await this.createPassportPrintRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke a passport (a lost or misprinted tag). Refused once the item has sold — the passport is then part of its history.
   */
  async createPassportRevokeRaw(requestParameters: CreatePassportRevokeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PassportResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPassportRevoke.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/{id}/revoke`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PassportResponseFromJSON(jsonValue));
  }

  /**
   * Revoke a passport (a lost or misprinted tag). Refused once the item has sold — the passport is then part of its history.
   */
  async createPassportRevoke(requestParameters: CreatePassportRevokeRequest, initOverrides?: RequestInit): Promise<PassportResponse> {
    const response = await this.createPassportRevokeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bind (or re-bind) a passport to the NFC tag you wrote its nfcUrl to: the tag UID (hex), and whether you locked the tag read-only. Refused once the item has sold, for a locked tag, or a tag already on another item.
   */
  async createPassportTagRaw(requestParameters: CreatePassportTagOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PassportResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPassportTag.');
    }

    if (requestParameters.createPassportTagRequest === null || requestParameters.createPassportTagRequest === undefined) {
      throw new runtime.RequiredError('createPassportTagRequest','Required parameter requestParameters.createPassportTagRequest was null or undefined when calling createPassportTag.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/{id}/tag`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePassportTagRequestToJSON(requestParameters.createPassportTagRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PassportResponseFromJSON(jsonValue));
  }

  /**
   * Bind (or re-bind) a passport to the NFC tag you wrote its nfcUrl to: the tag UID (hex), and whether you locked the tag read-only. Refused once the item has sold, for a locked tag, or a tag already on another item.
   */
  async createPassportTag(requestParameters: CreatePassportTagOperationRequest, initOverrides?: RequestInit): Promise<PassportResponse> {
    const response = await this.createPassportTagRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make up to 200 Crossly listings rentable with the same options (a day rate, or a share of each price).
   */
  async createRentalBulkRentableRaw(requestParameters: CreateRentalBulkRentableOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRentalBulkRentableResponse>> {
    if (requestParameters.createRentalBulkRentableRequest === null || requestParameters.createRentalBulkRentableRequest === undefined) {
      throw new runtime.RequiredError('createRentalBulkRentableRequest','Required parameter requestParameters.createRentalBulkRentableRequest was null or undefined when calling createRentalBulkRentable.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/bulk-rentable`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRentalBulkRentableRequestToJSON(requestParameters.createRentalBulkRentableRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRentalBulkRentableResponseFromJSON(jsonValue));
  }

  /**
   * Make up to 200 Crossly listings rentable with the same options (a day rate, or a share of each price).
   */
  async createRentalBulkRentable(requestParameters: CreateRentalBulkRentableOperationRequest, initOverrides?: RequestInit): Promise<CreateRentalBulkRentableResponse> {
    const response = await this.createRentalBulkRentableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One pending request at a time (409 otherwise). Approved on the spot when your last 90 days are clean (no auto-cancelled orders, disputes lost or chargebacks lost) and every number asked is at most twice your current limit; otherwise Crossly staff review it. `valueCents` is US cents.
   * Ask for a higher Crossly Shop selling limit.
   */
  async createShopLimitRequestRaw(requestParameters: CreateShopLimitRequestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateShopLimitRequestResponse>> {
    if (requestParameters.createShopLimitRequestRequest === null || requestParameters.createShopLimitRequestRequest === undefined) {
      throw new runtime.RequiredError('createShopLimitRequestRequest','Required parameter requestParameters.createShopLimitRequestRequest was null or undefined when calling createShopLimitRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/shop-limits/requests`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateShopLimitRequestRequestToJSON(requestParameters.createShopLimitRequestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateShopLimitRequestResponseFromJSON(jsonValue));
  }

  /**
   * One pending request at a time (409 otherwise). Approved on the spot when your last 90 days are clean (no auto-cancelled orders, disputes lost or chargebacks lost) and every number asked is at most twice your current limit; otherwise Crossly staff review it. `valueCents` is US cents.
   * Ask for a higher Crossly Shop selling limit.
   */
  async createShopLimitRequest(requestParameters: CreateShopLimitRequestOperationRequest, initOverrides?: RequestInit): Promise<CreateShopLimitRequestResponse> {
    const response = await this.createShopLimitRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.
   */
  async createStoryRaw(requestParameters: CreateStoryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStoryResponse>> {
    if (requestParameters.createStoryRequest === null || requestParameters.createStoryRequest === undefined) {
      throw new runtime.RequiredError('createStoryRequest','Required parameter requestParameters.createStoryRequest was null or undefined when calling createStory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stories`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStoryRequestToJSON(requestParameters.createStoryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStoryResponseFromJSON(jsonValue));
  }

  /**
   * Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.
   */
  async createStory(requestParameters: CreateStoryOperationRequest, initOverrides?: RequestInit): Promise<CreateStoryResponse> {
    const response = await this.createStoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group (\"buy any 3\").
   */
  async createVariationGroupRaw(requestParameters: CreateVariationGroupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVariationGroupResponse>> {
    if (requestParameters.createVariationGroupRequest === null || requestParameters.createVariationGroupRequest === undefined) {
      throw new runtime.RequiredError('createVariationGroupRequest','Required parameter requestParameters.createVariationGroupRequest was null or undefined when calling createVariationGroup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/variation-groups`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVariationGroupRequestToJSON(requestParameters.createVariationGroupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVariationGroupResponseFromJSON(jsonValue));
  }

  /**
   * Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group (\"buy any 3\").
   */
  async createVariationGroup(requestParameters: CreateVariationGroupOperationRequest, initOverrides?: RequestInit): Promise<CreateVariationGroupResponse> {
    const response = await this.createVariationGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn one listing into a variation group: each new value becomes its own listing (a copy, with its own price, quantity and SKU) and all of them one group.
   */
  async createVariationGroupGenerateRaw(requestParameters: CreateVariationGroupGenerateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVariationGroupGenerateResponse>> {
    if (requestParameters.createVariationGroupGenerateRequest === null || requestParameters.createVariationGroupGenerateRequest === undefined) {
      throw new runtime.RequiredError('createVariationGroupGenerateRequest','Required parameter requestParameters.createVariationGroupGenerateRequest was null or undefined when calling createVariationGroupGenerate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/variation-groups/generate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVariationGroupGenerateRequestToJSON(requestParameters.createVariationGroupGenerateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVariationGroupGenerateResponseFromJSON(jsonValue));
  }

  /**
   * Turn one listing into a variation group: each new value becomes its own listing (a copy, with its own price, quantity and SKU) and all of them one group.
   */
  async createVariationGroupGenerate(requestParameters: CreateVariationGroupGenerateOperationRequest, initOverrides?: RequestInit): Promise<CreateVariationGroupGenerateResponse> {
    const response = await this.createVariationGroupGenerateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.
   */
  async createVariationGroupGenerateMatrixRaw(requestParameters: CreateVariationGroupGenerateMatrixOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVariationGroupGenerateMatrixResponse>> {
    if (requestParameters.createVariationGroupGenerateMatrixRequest === null || requestParameters.createVariationGroupGenerateMatrixRequest === undefined) {
      throw new runtime.RequiredError('createVariationGroupGenerateMatrixRequest','Required parameter requestParameters.createVariationGroupGenerateMatrixRequest was null or undefined when calling createVariationGroupGenerateMatrix.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/variation-groups/generate-matrix`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVariationGroupGenerateMatrixRequestToJSON(requestParameters.createVariationGroupGenerateMatrixRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVariationGroupGenerateMatrixResponseFromJSON(jsonValue));
  }

  /**
   * Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.
   */
  async createVariationGroupGenerateMatrix(requestParameters: CreateVariationGroupGenerateMatrixOperationRequest, initOverrides?: RequestInit): Promise<CreateVariationGroupGenerateMatrixResponse> {
    const response = await this.createVariationGroupGenerateMatrixRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish a variation group per platform: one listing with a variation picker where the platform supports it (eBay, Shopify, Etsy), one per option elsewhere. Each platform reports its own outcome.
   */
  async createVariationGroupPublishRaw(requestParameters: CreateVariationGroupPublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVariationGroupPublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createVariationGroupPublish.');
    }

    if (requestParameters.createVariationGroupPublishRequest === null || requestParameters.createVariationGroupPublishRequest === undefined) {
      throw new runtime.RequiredError('createVariationGroupPublishRequest','Required parameter requestParameters.createVariationGroupPublishRequest was null or undefined when calling createVariationGroupPublish.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/variation-groups/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVariationGroupPublishRequestToJSON(requestParameters.createVariationGroupPublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVariationGroupPublishResponseFromJSON(jsonValue));
  }

  /**
   * Publish a variation group per platform: one listing with a variation picker where the platform supports it (eBay, Shopify, Etsy), one per option elsewhere. Each platform reports its own outcome.
   */
  async createVariationGroupPublish(requestParameters: CreateVariationGroupPublishOperationRequest, initOverrides?: RequestInit): Promise<CreateVariationGroupPublishResponse> {
    const response = await this.createVariationGroupPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing\'s video.
   */
  async createVideoStudioFinalizeRaw(requestParameters: CreateVideoStudioFinalizeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVideoStudioFinalizeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/video-studio/finalize`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVideoStudioFinalizeRequestToJSON(requestParameters.createVideoStudioFinalizeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVideoStudioFinalizeResponseFromJSON(jsonValue));
  }

  /**
   * Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing\'s video.
   */
  async createVideoStudioFinalize(requestParameters: CreateVideoStudioFinalizeOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateVideoStudioFinalizeResponse> {
    const response = await this.createVideoStudioFinalizeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Presign an R2 PUT (video/mp4, 15 min) for a listing video; finalize it after the upload.
   */
  async createVideoStudioUploadUrlRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVideoStudioUploadUrlResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/video-studio/upload-url`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVideoStudioUploadUrlResponseFromJSON(jsonValue));
  }

  /**
   * Presign an R2 PUT (video/mp4, 15 min) for a listing video; finalize it after the upload.
   */
  async createVideoStudioUploadUrl(initOverrides?: RequestInit): Promise<CreateVideoStudioUploadUrlResponse> {
    const response = await this.createVideoStudioUploadUrlRaw(initOverrides);
    return await response.value();
  }

  /**
   * Delete a draft, or cancel a published event (its page then says it was called off).
   */
  async deleteEventRaw(requestParameters: DeleteEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteEventResponseFromJSON(jsonValue));
  }

  /**
   * Delete a draft, or cancel a published event (its page then says it was called off).
   */
  async deleteEvent(requestParameters: DeleteEventRequest, initOverrides?: RequestInit): Promise<DeleteEventResponse> {
    const response = await this.deleteEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delist a listing (optionally narrowed to specific platforms via ?platforms=).
   */
  async deleteListingRaw(requestParameters: DeleteListingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteListingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteListing.');
    }

    const queryParameters: any = {};

    if (requestParameters.platforms !== undefined) {
      queryParameters['platforms'] = requestParameters.platforms;
    }

    if (requestParameters.platformListingIds !== undefined) {
      queryParameters['platformListingIds'] = requestParameters.platformListingIds;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteListingResponseFromJSON(jsonValue));
  }

  /**
   * Delist a listing (optionally narrowed to specific platforms via ?platforms=).
   */
  async deleteListing(requestParameters: DeleteListingRequest, initOverrides?: RequestInit): Promise<DeleteListingResponse> {
    const response = await this.deleteListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a tag (any case) from every listing.
   */
  async deleteListingTagRaw(requestParameters: DeleteListingTagRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdatedResponse>> {
    if (requestParameters.tag === null || requestParameters.tag === undefined) {
      throw new runtime.RequiredError('tag','Required parameter requestParameters.tag was null or undefined when calling deleteListingTag.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/tags/{tag}`.replace(`{${"tag"}}`, encodeURIComponent(String(requestParameters.tag))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdatedResponseFromJSON(jsonValue));
  }

  /**
   * Remove a tag (any case) from every listing.
   */
  async deleteListingTag(requestParameters: DeleteListingTagRequest, initOverrides?: RequestInit): Promise<UpdatedResponse> {
    const response = await this.deleteListingTagRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Removes the store\'s own rule (`deleted: true`). For a built-in it removes the store\'s changes, so Crossly\'s version applies again (`deleted: false`, `rule`).
   * Remove a word alert.
   */
  async deleteListingWordRuleRaw(requestParameters: DeleteListingWordRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteListingWordRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteListingWordRule.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listing-word-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteListingWordRuleResponseFromJSON(jsonValue));
  }

  /**
   * Removes the store\'s own rule (`deleted: true`). For a built-in it removes the store\'s changes, so Crossly\'s version applies again (`deleted: false`, `rule`).
   * Remove a word alert.
   */
  async deleteListingWordRule(requestParameters: DeleteListingWordRuleRequest, initOverrides?: RequestInit): Promise<DeleteListingWordRuleResponse> {
    const response = await this.deleteListingWordRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a clip down.
   */
  async deleteLiveClipRaw(requestParameters: DeleteLiveClipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.clipId === null || requestParameters.clipId === undefined) {
      throw new runtime.RequiredError('clipId','Required parameter requestParameters.clipId was null or undefined when calling deleteLiveClip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-clips/{clipId}`.replace(`{${"clipId"}}`, encodeURIComponent(String(requestParameters.clipId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Take a clip down.
   */
  async deleteLiveClip(requestParameters: DeleteLiveClipRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteLiveClipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a simulcast destination. Refused while a live show is sending to it.
   */
  async deleteLiveDestinationRaw(requestParameters: DeleteLiveDestinationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteLiveDestination.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live/destinations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Remove a simulcast destination. Refused while a live show is sending to it.
   */
  async deleteLiveDestination(requestParameters: DeleteLiveDestinationRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteLiveDestinationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Unpin the launch from your live show. Returns `{ ok }`.
   */
  async deleteLiveStreamPinLaunchRaw(requestParameters: DeleteLiveStreamPinLaunchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteLiveStreamPinLaunch.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/pin-launch`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Unpin the launch from your live show. Returns `{ ok }`.
   */
  async deleteLiveStreamPinLaunch(requestParameters: DeleteLiveStreamPinLaunchRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteLiveStreamPinLaunchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop offering a listing for rent (existing bookings stand).
   */
  async deleteRentalOfferRaw(requestParameters: DeleteRentalOfferRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling deleteRentalOffer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/offers/{platformListingId}`.replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Stop offering a listing for rent (existing bookings stand).
   */
  async deleteRentalOffer(requestParameters: DeleteRentalOfferRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteRentalOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take one story slide down before it expires.
   */
  async deleteStoryRaw(requestParameters: DeleteStoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteStory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stories/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Take one story slide down before it expires.
   */
  async deleteStory(requestParameters: DeleteStoryRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteStoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Dissolve a group. Its options stay as ordinary listings.
   */
  async deleteVariationGroupRaw(requestParameters: DeleteVariationGroupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteVariationGroup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/variation-groups/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Dissolve a group. Its options stay as ordinary listings.
   */
  async deleteVariationGroup(requestParameters: DeleteVariationGroupRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteVariationGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your events.
   */
  async getEventRaw(requestParameters: GetEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<EventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => EventResponseFromJSON(jsonValue));
  }

  /**
   * One of your events.
   */
  async getEvent(requestParameters: GetEventRequest, initOverrides?: RequestInit): Promise<EventResponse> {
    const response = await this.getEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Views, RSVPs, and what the linked listings sold on Crossly during the event (orders, units, revenue in cents).
   */
  async getEventAnalyticRaw(requestParameters: GetEventAnalyticRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetEventAnalyticResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getEventAnalytic.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events/{id}/analytics`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetEventAnalyticResponseFromJSON(jsonValue));
  }

  /**
   * Views, RSVPs, and what the linked listings sold on Crossly during the event (orders, units, revenue in cents).
   */
  async getEventAnalytic(requestParameters: GetEventAnalyticRequest, initOverrides?: RequestInit): Promise<GetEventAnalyticResponse> {
    const response = await this.getEventAnalyticRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one listing with its platform rows.
   */
  async getListingRaw(requestParameters: GetListingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListing.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingResponseFromJSON(jsonValue));
  }

  /**
   * Get one listing with its platform rows.
   */
  async getListing(requestParameters: GetListingRequest, initOverrides?: RequestInit): Promise<GetListingResponse> {
    const response = await this.getListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The change set and up to 200 of its revisions, each with its field `diff` ({ field: { from, to } }).
   * Get a change set with its revisions.
   */
  async getListingChangeSetRaw(requestParameters: GetListingChangeSetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingChangeSetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingChangeSet.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/change-sets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingChangeSetResponseFromJSON(jsonValue));
  }

  /**
   * The change set and up to 200 of its revisions, each with its field `diff` ({ field: { from, to } }).
   * Get a change set with its revisions.
   */
  async getListingChangeSet(requestParameters: GetListingChangeSetRequest, initOverrides?: RequestInit): Promise<GetListingChangeSetResponse> {
    const response = await this.getListingChangeSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The columns a listings CSV export can carry (master fields + each connected marketplace) and the saved presets.
   */
  async getListingCsvColumnRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingCsvColumnResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/csv/columns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingCsvColumnResponseFromJSON(jsonValue));
  }

  /**
   * The columns a listings CSV export can carry (master fields + each connected marketplace) and the saved presets.
   */
  async getListingCsvColumn(initOverrides?: RequestInit): Promise<GetListingCsvColumnResponse> {
    const response = await this.getListingCsvColumnRaw(initOverrides);
    return await response.value();
  }

  /**
   * `ai` ({ tone: neutral | friendly | professional | humorous, length: standard | concise, `fillOptionalFields`, `instructions` { title, description, condition }, `templates` [{ id, name, prompt }] }), `descriptionFooter` (appended to every published description), `marketplaceFooters` (a marketplace\'s own footer, instead of the store\'s), `defaultMarketplaces` (where a new listing starts; [] = every listable one), `photoFit` (marketplace id → crop | pad_white | pad_black: how its photos are fitted to its frame on publish; absent = as uploaded), `staleAfterDays`, `requireSku` and `version`.
   * Get the store\'s listing defaults.
   */
  async getListingDefaultRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingDefaultResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listing-defaults`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingDefaultResponseFromJSON(jsonValue));
  }

  /**
   * `ai` ({ tone: neutral | friendly | professional | humorous, length: standard | concise, `fillOptionalFields`, `instructions` { title, description, condition }, `templates` [{ id, name, prompt }] }), `descriptionFooter` (appended to every published description), `marketplaceFooters` (a marketplace\'s own footer, instead of the store\'s), `defaultMarketplaces` (where a new listing starts; [] = every listable one), `photoFit` (marketplace id → crop | pad_white | pad_black: how its photos are fitted to its frame on publish; absent = as uploaded), `staleAfterDays`, `requireSku` and `version`.
   * Get the store\'s listing defaults.
   */
  async getListingDefault(initOverrides?: RequestInit): Promise<GetListingDefaultResponse> {
    const response = await this.getListingDefaultRaw(initOverrides);
    return await response.value();
  }

  /**
   * Distinct brands + categories across listings + inventory.
   */
  async getListingFacetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingFacetResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/facets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingFacetResponseFromJSON(jsonValue));
  }

  /**
   * Distinct brands + categories across listings + inventory.
   */
  async getListingFacet(initOverrides?: RequestInit): Promise<GetListingFacetResponse> {
    const response = await this.getListingFacetRaw(initOverrides);
    return await response.value();
  }

  /**
   * A photo cleanup\'s progress and every photo it replaced (sourceUrl → url, with the variant id to revert).
   */
  async getListingPhotoCleanupRaw(requestParameters: GetListingPhotoCleanupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingPhotoCleanupResponse>> {
    if (requestParameters.jobId === null || requestParameters.jobId === undefined) {
      throw new runtime.RequiredError('jobId','Required parameter requestParameters.jobId was null or undefined when calling getListingPhotoCleanup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/photos/cleanup/{jobId}`.replace(`{${"jobId"}}`, encodeURIComponent(String(requestParameters.jobId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingPhotoCleanupResponseFromJSON(jsonValue));
  }

  /**
   * A photo cleanup\'s progress and every photo it replaced (sourceUrl → url, with the variant id to revert).
   */
  async getListingPhotoCleanup(requestParameters: GetListingPhotoCleanupRequest, initOverrides?: RequestInit): Promise<GetListingPhotoCleanupResponse> {
    const response = await this.getListingPhotoCleanupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every item: the listing, the `field`, `before` (its value when proposed) and `after` (the proposed value), `status` and, when blocked or failed, the `reason`. Poll it while `status` is `generating`.
   * Get a proposal with its items.
   */
  async getListingProposalRaw(requestParameters: GetListingProposalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListingProposalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingProposal.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/proposals/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListingProposalResponseFromJSON(jsonValue));
  }

  /**
   * Every item: the listing, the `field`, `before` (its value when proposed) and `after` (the proposed value), `status` and, when blocked or failed, the `reason`. Poll it while `status` is `generating`.
   * Get a proposal with its items.
   */
  async getListingProposal(requestParameters: GetListingProposalRequest, initOverrides?: RequestInit): Promise<ListingProposalResponse> {
    const response = await this.getListingProposalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check whether a listing has everything each marketplace requires before publishing.
   */
  async getListingReadinessRaw(requestParameters: GetListingReadinessRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingReadinessResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingReadiness.');
    }

    const queryParameters: any = {};

    if (requestParameters.platforms !== undefined) {
      queryParameters['platforms'] = requestParameters.platforms;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/readiness`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingReadinessResponseFromJSON(jsonValue));
  }

  /**
   * Check whether a listing has everything each marketplace requires before publishing.
   */
  async getListingReadiness(requestParameters: GetListingReadinessRequest, initOverrides?: RequestInit): Promise<GetListingReadinessResponse> {
    const response = await this.getListingReadinessRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check whether a SKU is already used by one of this user\'s items.
   */
  async getListingSkuExistRaw(requestParameters: GetListingSkuExistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingSkuExistResponse>> {
    if (requestParameters.sku === null || requestParameters.sku === undefined) {
      throw new runtime.RequiredError('sku','Required parameter requestParameters.sku was null or undefined when calling getListingSkuExist.');
    }

    const queryParameters: any = {};

    if (requestParameters.sku !== undefined) {
      queryParameters['sku'] = requestParameters.sku;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/sku-exists`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingSkuExistResponseFromJSON(jsonValue));
  }

  /**
   * Check whether a SKU is already used by one of this user\'s items.
   */
  async getListingSkuExist(requestParameters: GetListingSkuExistRequest, initOverrides?: RequestInit): Promise<GetListingSkuExistResponse> {
    const response = await this.getListingSkuExistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `rules`: [{ id, platform (a marketplace id or \"all\"), pattern, match (word | regex), fields ([] = title, description, tags and brand), severity (warn | block), note, enabled, builtIn }]. Crossly\'s built-ins come first with id `default:<key>`; a block-severity hit stops that marketplace\'s publish.
   * List the store\'s word alerts.
   */
  async getListingWordRuleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingWordRuleResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listing-word-rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingWordRuleResponseFromJSON(jsonValue));
  }

  /**
   * `rules`: [{ id, platform (a marketplace id or \"all\"), pattern, match (word | regex), fields ([] = title, description, tags and brand), severity (warn | block), note, enabled, builtIn }]. Crossly\'s built-ins come first with id `default:<key>`; a block-severity hit stops that marketplace\'s publish.
   * List the store\'s word alerts.
   */
  async getListingWordRule(initOverrides?: RequestInit): Promise<GetListingWordRuleResponse> {
    const response = await this.getListingWordRuleRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s simulcast destinations: your YouTube, Facebook, TikTok, Instagram or other RTMP channels a live show is re-broadcast to. Each has its server URL, the last four characters of its stream key, whether new shows use it, and its last test. supported=false when this deployment\'s video provider cannot re-broadcast.
   */
  async getLiveDestinationRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveDestinationResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live/destinations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveDestinationResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s simulcast destinations: your YouTube, Facebook, TikTok, Instagram or other RTMP channels a live show is re-broadcast to. Each has its server URL, the last four characters of its stream key, whether new shows use it, and its last test. supported=false when this deployment\'s video provider cannot re-broadcast.
   */
  async getLiveDestination(initOverrides?: RequestInit): Promise<GetLiveDestinationResponse> {
    const response = await this.getLiveDestinationRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s live-show defaults: the control room\'s preselected auction length (seconds), the blocked chat words every new show starts with, and the giveaway tool\'s starting entry rule (follow | comment + keyword | tip) and winner count.
   */
  async getLiveSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveSettingResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s live-show defaults: the control room\'s preselected auction length (seconds), the blocked chat words every new show starts with, and the giveaway tool\'s starting entry rule (follow | comment + keyword | tip) and winner count.
   */
  async getLiveSetting(initOverrides?: RequestInit): Promise<GetLiveSettingResponse> {
    const response = await this.getLiveSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your shows that can still take listings (scheduled or live), soonest first. include=whatnot also says whether Whatnot shows can be listed (not yet: Whatnot has no show list wire).
   */
  async getLiveShowUpcomingRaw(requestParameters: GetLiveShowUpcomingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveShowUpcomingResponse>> {
    const queryParameters: any = {};

    if (requestParameters.include !== undefined) {
      queryParameters['include'] = requestParameters.include;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live/shows/upcoming`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveShowUpcomingResponseFromJSON(jsonValue));
  }

  /**
   * Your shows that can still take listings (scheduled or live), soonest first. include=whatnot also says whether Whatnot shows can be listed (not yet: Whatnot has no show list wire).
   */
  async getLiveShowUpcoming(requestParameters: GetLiveShowUpcomingRequest = {}, initOverrides?: RequestInit): Promise<GetLiveShowUpcomingResponse> {
    const response = await this.getLiveShowUpcomingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.
   */
  async getLiveStreamAnalyticRaw(requestParameters: GetLiveStreamAnalyticRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamAnalyticResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLiveStreamAnalytic.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/analytics`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamAnalyticResponseFromJSON(jsonValue));
  }

  /**
   * A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.
   */
  async getLiveStreamAnalytic(requestParameters: GetLiveStreamAnalyticRequest, initOverrides?: RequestInit): Promise<GetLiveStreamAnalyticResponse> {
    const response = await this.getLiveStreamAnalyticRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly\'s chat and checkout.
   */
  async getLiveStreamDestinationRaw(requestParameters: GetLiveStreamDestinationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamDestinationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLiveStreamDestination.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/destinations`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamDestinationResponseFromJSON(jsonValue));
  }

  /**
   * Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly\'s chat and checkout.
   */
  async getLiveStreamDestination(requestParameters: GetLiveStreamDestinationRequest, initOverrides?: RequestInit): Promise<GetLiveStreamDestinationResponse> {
    const response = await this.getLiveStreamDestinationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).
   */
  async getLiveStreamPromoteRaw(requestParameters: GetLiveStreamPromoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamPromoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLiveStreamPromote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/promote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamPromoteResponseFromJSON(jsonValue));
  }

  /**
   * A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).
   */
  async getLiveStreamPromote(requestParameters: GetLiveStreamPromoteRequest, initOverrides?: RequestInit): Promise<GetLiveStreamPromoteResponse> {
    const response = await this.getLiveStreamPromoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).
   */
  async getLiveStreamPromoteSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamPromoteSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/promote-settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamPromoteSettingResponseFromJSON(jsonValue));
  }

  /**
   * Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).
   */
  async getLiveStreamPromoteSetting(initOverrides?: RequestInit): Promise<GetLiveStreamPromoteSettingResponse> {
    const response = await this.getLiveStreamPromoteSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * The show’s numbers: duration, peak viewers, items sold and gross, tips, chat messages, auctions run, lineup size and the replay URL.
   */
  async getLiveStreamRecapRaw(requestParameters: GetLiveStreamRecapRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamRecapResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLiveStreamRecap.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/recap`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamRecapResponseFromJSON(jsonValue));
  }

  /**
   * The show’s numbers: duration, peak viewers, items sold and gross, tips, chat messages, auctions run, lineup size and the replay URL.
   */
  async getLiveStreamRecap(requestParameters: GetLiveStreamRecapRequest, initOverrides?: RequestInit): Promise<GetLiveStreamRecapResponse> {
    const response = await this.getLiveStreamRecapRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.
   */
  async getPassportRaw(requestParameters: GetPassportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPassportResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getPassport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPassportResponseFromJSON(jsonValue));
  }

  /**
   * One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.
   */
  async getPassport(requestParameters: GetPassportRequest, initOverrides?: RequestInit): Promise<GetPassportResponse> {
    const response = await this.getPassportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A passport draft and its passports (photos, serial, tag and label state of each).
   */
  async getPassportDraftRaw(requestParameters: GetPassportDraftRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PassportDraftResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getPassportDraft.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/drafts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PassportDraftResponseFromJSON(jsonValue));
  }

  /**
   * A passport draft and its passports (photos, serial, tag and label state of each).
   */
  async getPassportDraft(requestParameters: GetPassportDraftRequest, initOverrides?: RequestInit): Promise<PassportDraftResponse> {
    const response = await this.getPassportDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where a passport print job sent to your agent is: queued, sent, done, failed, expired or duplicate.
   */
  async getPassportPrintRaw(requestParameters: GetPassportPrintRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPassportPrintResponse>> {
    if (requestParameters.jobId === null || requestParameters.jobId === undefined) {
      throw new runtime.RequiredError('jobId','Required parameter requestParameters.jobId was null or undefined when calling getPassportPrint.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/print/{jobId}`.replace(`{${"jobId"}}`, encodeURIComponent(String(requestParameters.jobId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPassportPrintResponseFromJSON(jsonValue));
  }

  /**
   * Where a passport print job sent to your agent is: queued, sent, done, failed, expired or duplicate.
   */
  async getPassportPrint(requestParameters: GetPassportPrintRequest, initOverrides?: RequestInit): Promise<GetPassportPrintResponse> {
    const response = await this.getPassportPrintRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Selling options: own-price match (Crossly sells your items at your own lower price for the same item on another marketplace; dollar-priced copies only) and layaway (buyers may put items on layaway). Both on by default.
   */
  async getPricingSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPricingSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/pricing/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPricingSettingResponseFromJSON(jsonValue));
  }

  /**
   * Selling options: own-price match (Crossly sells your items at your own lower price for the same item on another marketplace; dollar-priced copies only) and layaway (buyers may put items on layaway). Both on by default.
   */
  async getPricingSetting(initOverrides?: RequestInit): Promise<GetPricingSettingResponse> {
    const response = await this.getPricingSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * What one catalog product (market_sku_id, in one condition) actually sold for across Crossly in the last 180 days: median, p25/p75, p10/p90 (null under 10 sales), sale count, last sold, and days from listing to sale (median, p25, p75). Pass marketSkuId (+ optional condition) or one of your listingIds. comps is null until there are 3+ sales from 2+ sellers; holdCode says why there is nothing (no_market_sku, mixed_inventory, below_privacy_floor) — the same reasons a sold_median reprice rule holds.
   */
  async getPricingSoldCompRaw(requestParameters: GetPricingSoldCompRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPricingSoldCompResponse>> {
    const queryParameters: any = {};

    if (requestParameters.marketSkuId !== undefined) {
      queryParameters['marketSkuId'] = requestParameters.marketSkuId;
    }

    if (requestParameters.condition !== undefined) {
      queryParameters['condition'] = requestParameters.condition;
    }

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/pricing/sold-comps`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPricingSoldCompResponseFromJSON(jsonValue));
  }

  /**
   * What one catalog product (market_sku_id, in one condition) actually sold for across Crossly in the last 180 days: median, p25/p75, p10/p90 (null under 10 sales), sale count, last sold, and days from listing to sale (median, p25, p75). Pass marketSkuId (+ optional condition) or one of your listingIds. comps is null until there are 3+ sales from 2+ sellers; holdCode says why there is nothing (no_market_sku, mixed_inventory, below_privacy_floor) — the same reasons a sold_median reprice rule holds.
   */
  async getPricingSoldComp(requestParameters: GetPricingSoldCompRequest = {}, initOverrides?: RequestInit): Promise<GetPricingSoldCompResponse> {
    const response = await this.getPricingSoldCompRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.
   */
  async getRentalPolicyRaw(requestParameters: GetRentalPolicyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRentalPolicyResponse>> {
    const queryParameters: any = {};

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/policy`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRentalPolicyResponseFromJSON(jsonValue));
  }

  /**
   * The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.
   */
  async getRentalPolicy(requestParameters: GetRentalPolicyRequest = {}, initOverrides?: RequestInit): Promise<GetRentalPolicyResponse> {
    const response = await this.getRentalPolicyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store’s rental defaults (every item inherits them) and its payout timing.
   */
  async getRentalSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRentalSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRentalSettingResponseFromJSON(jsonValue));
  }

  /**
   * The store’s rental defaults (every item inherits them) and its payout timing.
   */
  async getRentalSetting(initOverrides?: RequestInit): Promise<GetRentalSettingResponse> {
    const response = await this.getRentalSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Per seller account, shared by all your stores. Counts live + scheduled Crossly Shop listings once each; value is the US-dollar shop price x quantity (an auction at max(start, reserve, buy-now)). Drafts, sold/ended listings and Trade Block posts are not counted, and selling frees space at once. `unlimited` is true for sandbox sellers.
   * Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.
   */
  async getShopLimitRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetShopLimitResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/shop-limits`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetShopLimitResponseFromJSON(jsonValue));
  }

  /**
   * Per seller account, shared by all your stores. Counts live + scheduled Crossly Shop listings once each; value is the US-dollar shop price x quantity (an auction at max(start, reserve, buy-now)). Drafts, sold/ended listings and Trade Block posts are not counted, and selling frees space at once. `unlimited` is true for sandbox sellers.
   * Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.
   */
  async getShopLimit(initOverrides?: RequestInit): Promise<GetShopLimitResponse> {
    const response = await this.getShopLimitRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search the StockX catalog (style code, SKU or words) to pick the product a StockX ask is on.
   */
  async getStockxCatalogRaw(requestParameters: GetStockxCatalogRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStockxCatalogResponse>> {
    if (requestParameters.q === null || requestParameters.q === undefined) {
      throw new runtime.RequiredError('q','Required parameter requestParameters.q was null or undefined when calling getStockxCatalog.');
    }

    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.pageSize !== undefined) {
      queryParameters['pageSize'] = requestParameters.pageSize;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stockx/catalog`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStockxCatalogResponseFromJSON(jsonValue));
  }

  /**
   * Search the StockX catalog (style code, SKU or words) to pick the product a StockX ask is on.
   */
  async getStockxCatalog(requestParameters: GetStockxCatalogRequest, initOverrides?: RequestInit): Promise<GetStockxCatalogResponse> {
    const response = await this.getStockxCatalogRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lowest ask, highest bid and suggested prices for one StockX size.
   */
  async getStockxCatalogVariantMarketDataRaw(requestParameters: GetStockxCatalogVariantMarketDataRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStockxCatalogVariantMarketDataResponse>> {
    if (requestParameters.productId === null || requestParameters.productId === undefined) {
      throw new runtime.RequiredError('productId','Required parameter requestParameters.productId was null or undefined when calling getStockxCatalogVariantMarketData.');
    }

    if (requestParameters.variantId === null || requestParameters.variantId === undefined) {
      throw new runtime.RequiredError('variantId','Required parameter requestParameters.variantId was null or undefined when calling getStockxCatalogVariantMarketData.');
    }

    const queryParameters: any = {};

    if (requestParameters.currency !== undefined) {
      queryParameters['currency'] = requestParameters.currency;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stockx/catalog/{productId}/variants/{variantId}/market-data`.replace(`{${"productId"}}`, encodeURIComponent(String(requestParameters.productId))).replace(`{${"variantId"}}`, encodeURIComponent(String(requestParameters.variantId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStockxCatalogVariantMarketDataResponseFromJSON(jsonValue));
  }

  /**
   * Lowest ask, highest bid and suggested prices for one StockX size.
   */
  async getStockxCatalogVariantMarketData(requestParameters: GetStockxCatalogVariantMarketDataRequest, initOverrides?: RequestInit): Promise<GetStockxCatalogVariantMarketDataResponse> {
    const response = await this.getStockxCatalogVariantMarketDataRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.
   */
  async getStoryAnalyticRaw(requestParameters: GetStoryAnalyticRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStoryAnalyticResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStoryAnalytic.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stories/{id}/analytics`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStoryAnalyticResponseFromJSON(jsonValue));
  }

  /**
   * One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.
   */
  async getStoryAnalytic(requestParameters: GetStoryAnalyticRequest, initOverrides?: RequestInit): Promise<GetStoryAnalyticResponse> {
    const response = await this.getStoryAnalyticRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Soonest first. Each entry: `kind`, `source` (the exact feature, e.g. brand_drop or auction), `title`, `startsAt` / `endsAt` (ISO 8601; an all-day entry runs 00:00Z to 00:00Z the day after its last), `href` (the dashboard page that manages it) and `conflict` with `conflicts[]` ({ id, reason }) when it clashes with another entry: a drop during a live show, a timed sale while you are on vacation. Default window: a week back to 60 days ahead; at most 186 days. `meta.partial` is true when a source could not be read.
   * Your store calendar: scheduled listings, drops, live shows, sales, events, rentals, workflow runs, vacation, tax deadlines and goal period ends.
   */
  async listCalendarRaw(requestParameters: ListCalendarRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCalendarResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.kinds !== undefined) {
      queryParameters['kinds'] = requestParameters.kinds;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/calendar`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCalendarResponseFromJSON(jsonValue));
  }

  /**
   * Soonest first. Each entry: `kind`, `source` (the exact feature, e.g. brand_drop or auction), `title`, `startsAt` / `endsAt` (ISO 8601; an all-day entry runs 00:00Z to 00:00Z the day after its last), `href` (the dashboard page that manages it) and `conflict` with `conflicts[]` ({ id, reason }) when it clashes with another entry: a drop during a live show, a timed sale while you are on vacation. Default window: a week back to 60 days ahead; at most 186 days. `meta.partial` is true when a source could not be read.
   * Your store calendar: scheduled listings, drops, live shows, sales, events, rentals, workflow runs, vacation, tax deadlines and goal period ends.
   */
  async listCalendar(requestParameters: ListCalendarRequest = {}, initOverrides?: RequestInit): Promise<ListCalendarResponse> {
    const response = await this.listCalendarRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who RSVPd: display name, avatar, going or interested, and when. No contact details.
   */
  async listEventAttendeesRaw(requestParameters: ListEventAttendeesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListEventAttendeesResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listEventAttendees.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events/{id}/attendees`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListEventAttendeesResponseFromJSON(jsonValue));
  }

  /**
   * Who RSVPd: display name, avatar, going or interested, and when. No contact details.
   */
  async listEventAttendees(requestParameters: ListEventAttendeesRequest, initOverrides?: RequestInit): Promise<ListEventAttendeesResponse> {
    const response = await this.listEventAttendeesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your events (launches, sales, live shows, drops, meetups, pop-ups, workshops, parties): schedule, status, phase, and going/interested counts.
   */
  async listEventsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListEventsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListEventsResponseFromJSON(jsonValue));
  }

  /**
   * Your events (launches, sales, live shows, drops, meetups, pop-ups, workshops, parties): schedule, status, phase, and going/interested counts.
   */
  async listEvents(initOverrides?: RequestInit): Promise<ListEventsResponse> {
    const response = await this.listEventsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Crossly\'s AI-image detections for a listing\'s photos.
   */
  async listListingAiDetectionsRaw(requestParameters: ListListingAiDetectionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingAiDetectionsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listListingAiDetections.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/ai-detections`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingAiDetectionsResponseFromJSON(jsonValue));
  }

  /**
   * Crossly\'s AI-image detections for a listing\'s photos.
   */
  async listListingAiDetections(requestParameters: ListListingAiDetectionsRequest, initOverrides?: RequestInit): Promise<ListListingAiDetectionsResponse> {
    const response = await this.listListingAiDetectionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every action that changed listings: `source` (editor, bulk_edit, grid, ai_improve, repricer, workflow, api, mcp, restore, revert), `rowCount` listings, the `fields` it touched, who made it (`actor.kind`: user, member, workflow, ai, api, mcp, system), `revertedAt` once undone and a `sample` of its listings. Filter with `source`. Kept 90 days. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page; absent on the last page.
   * List change sets (edits that can be undone).
   */
  async listListingChangeSetsRaw(requestParameters: ListListingChangeSetsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingChangeSetsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.before !== undefined) {
      queryParameters['before'] = requestParameters.before;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/change-sets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingChangeSetsResponseFromJSON(jsonValue));
  }

  /**
   * Every action that changed listings: `source` (editor, bulk_edit, grid, ai_improve, repricer, workflow, api, mcp, restore, revert), `rowCount` listings, the `fields` it touched, who made it (`actor.kind`: user, member, workflow, ai, api, mcp, system), `revertedAt` once undone and a `sample` of its listings. Filter with `source`. Kept 90 days. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page; absent on the last page.
   * List change sets (edits that can be undone).
   */
  async listListingChangeSets(requestParameters: ListListingChangeSetsRequest = {}, initOverrides?: RequestInit): Promise<ListListingChangeSetsResponse> {
    const response = await this.listListingChangeSetsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sales newest first, the last 60 days by default (`from` reaches further, up to 90). Each row: `saleId`, `listingId`, `listingTitle`, `soldOn`, `detectedAt`, `qtySold`, `qtyRemaining` and `outcomes[]` ({ platform, accountSlot, code, at, error, attempt }), code one of delisted, delisted_after_offer_cancel, qty_decremented, not_listed, already_delisted, disabled_by_policy, failed_connection, failed_unexpected, pending. `status` narrows to sales with a failed outcome, one still pending, or all settled (done). Retry a failed one with POST /api/v1/listings/delist-outcomes/:saleId/retry.
   * List delist outcomes: per sale, what happened on every other marketplace.
   */
  async listListingDelistOutcomesRaw(requestParameters: ListListingDelistOutcomesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingDelistOutcomesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/delist-outcomes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingDelistOutcomesResponseFromJSON(jsonValue));
  }

  /**
   * Sales newest first, the last 60 days by default (`from` reaches further, up to 90). Each row: `saleId`, `listingId`, `listingTitle`, `soldOn`, `detectedAt`, `qtySold`, `qtyRemaining` and `outcomes[]` ({ platform, accountSlot, code, at, error, attempt }), code one of delisted, delisted_after_offer_cancel, qty_decremented, not_listed, already_delisted, disabled_by_policy, failed_connection, failed_unexpected, pending. `status` narrows to sales with a failed outcome, one still pending, or all settled (done). Retry a failed one with POST /api/v1/listings/delist-outcomes/:saleId/retry.
   * List delist outcomes: per sale, what happened on every other marketplace.
   */
  async listListingDelistOutcomes(requestParameters: ListListingDelistOutcomesRequest = {}, initOverrides?: RequestInit): Promise<ListListingDelistOutcomesResponse> {
    const response = await this.listListingDelistOutcomesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List detected marketplace-drift discrepancies for a listing.
   */
  async listListingDiscrepanciesRaw(requestParameters: ListListingDiscrepanciesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingDiscrepanciesResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listListingDiscrepancies.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/discrepancies`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingDiscrepanciesResponseFromJSON(jsonValue));
  }

  /**
   * List detected marketplace-drift discrepancies for a listing.
   */
  async listListingDiscrepancies(requestParameters: ListListingDiscrepanciesRequest, initOverrides?: RequestInit): Promise<ListListingDiscrepanciesResponse> {
    const response = await this.listListingDiscrepanciesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Filter listings → return matching id list (no pagination).
   */
  async listListingIdsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingIdsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/ids`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingIdsResponseFromJSON(jsonValue));
  }

  /**
   * Filter listings → return matching id list (no pagination).
   */
  async listListingIds(initOverrides?: RequestInit): Promise<ListListingIdsResponse> {
    const response = await this.listListingIdsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Open (not dismissed) issues, most severe first. Each: `key`, `type` (one of sold_but_live, partially_delisted, qty_mismatch, price_drift, missing_sku, publish_failed, stale_sync, unlinked_live), `severity`, `listingId`, `listingTitle`, `platform`, `accountSlot`, `reason`, `fix` ({ verb, label }), and for qty_mismatch `listedQuantity` / `expectedQuantity`, for price_drift `listedPrice` / `suggestedPrice` / `currency`. `meta.counts` holds the open issues per type whatever `type` filter is on. Fix one with POST /api/v1/listings/issues/:key/fix, set one aside with POST /api/v1/listings/issues/:key/dismiss.
   * List listing issues: what needs attention across the inventory, each with a one-click fix.
   */
  async listListingIssuesRaw(requestParameters: ListListingIssuesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingIssuesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.type !== undefined) {
      queryParameters['type'] = requestParameters.type;
    }

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/issues`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingIssuesResponseFromJSON(jsonValue));
  }

  /**
   * Open (not dismissed) issues, most severe first. Each: `key`, `type` (one of sold_but_live, partially_delisted, qty_mismatch, price_drift, missing_sku, publish_failed, stale_sync, unlinked_live), `severity`, `listingId`, `listingTitle`, `platform`, `accountSlot`, `reason`, `fix` ({ verb, label }), and for qty_mismatch `listedQuantity` / `expectedQuantity`, for price_drift `listedPrice` / `suggestedPrice` / `currency`. `meta.counts` holds the open issues per type whatever `type` filter is on. Fix one with POST /api/v1/listings/issues/:key/fix, set one aside with POST /api/v1/listings/issues/:key/dismiss.
   * List listing issues: what needs attention across the inventory, each with a one-click fix.
   */
  async listListingIssues(requestParameters: ListListingIssuesRequest = {}, initOverrides?: RequestInit): Promise<ListListingIssuesResponse> {
    const response = await this.listListingIssuesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Proposals waiting for review or already reviewed: `source` (ai_bulk, mcp, workflow, manual, api), `status` (generating, open, closed, failed), item `counts` by status (pending, applied, rejected, blocked, failed) and `listingCount`. Filter with `status` (open, closed, all) and `source`. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page.
   * List proposed listing changes.
   */
  async listListingProposalsRaw(requestParameters: ListListingProposalsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingProposalsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.before !== undefined) {
      queryParameters['before'] = requestParameters.before;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/proposals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingProposalsResponseFromJSON(jsonValue));
  }

  /**
   * Proposals waiting for review or already reviewed: `source` (ai_bulk, mcp, workflow, manual, api), `status` (generating, open, closed, failed), item `counts` by status (pending, applied, rejected, blocked, failed) and `listingCount`. Filter with `status` (open, closed, all) and `source`. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page.
   * List proposed listing changes.
   */
  async listListingProposals(requestParameters: ListListingProposalsRequest = {}, initOverrides?: RequestInit): Promise<ListListingProposalsResponse> {
    const response = await this.listListingProposalsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One row per listing × marketplace of a crosspost, update, delist or relist job in the last 30 days, newest first. `state`: `active` (default), `failed` or `done`. Optional `platform`, `listingId`. Keyset paging: pass `meta.nextCursor` back as `cursor`. `meta.counts` holds the total per state. Retry failed tasks with POST /v1/listings/publish-tasks/retry.
   * List publish tasks (the Publishing queue).
   */
  async listListingPublishTasksRaw(requestParameters: ListListingPublishTasksRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingPublishTasksResponse>> {
    const queryParameters: any = {};

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/publish-tasks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingPublishTasksResponseFromJSON(jsonValue));
  }

  /**
   * One row per listing × marketplace of a crosspost, update, delist or relist job in the last 30 days, newest first. `state`: `active` (default), `failed` or `done`. Optional `platform`, `listingId`. Keyset paging: pass `meta.nextCursor` back as `cursor`. `meta.counts` holds the total per state. Retry failed tasks with POST /v1/listings/publish-tasks/retry.
   * List publish tasks (the Publishing queue).
   */
  async listListingPublishTasks(requestParameters: ListListingPublishTasksRequest = {}, initOverrides?: RequestInit): Promise<ListListingPublishTasksResponse> {
    const response = await this.listListingPublishTasksRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each revision: `diff` ({ field: { from, to } } over title, description, price, quantity, condition, brand, size, color, tags, sku, images, category), the change set it belongs to (`changeSetId`, `source`, `label`), who made it (`actor`) and `revertedAt` when that change set was undone. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page; absent on the last page.
   * List a listing\'s revisions.
   */
  async listListingRevisionsRaw(requestParameters: ListListingRevisionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingRevisionsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listListingRevisions.');
    }

    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.before !== undefined) {
      queryParameters['before'] = requestParameters.before;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/revisions`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingRevisionsResponseFromJSON(jsonValue));
  }

  /**
   * Each revision: `diff` ({ field: { from, to } } over title, description, price, quantity, condition, brand, size, color, tags, sku, images, category), the change set it belongs to (`changeSetId`, `source`, `label`), who made it (`actor`) and `revertedAt` when that change set was undone. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page; absent on the last page.
   * List a listing\'s revisions.
   */
  async listListingRevisions(requestParameters: ListListingRevisionsRequest, initOverrides?: RequestInit): Promise<ListListingRevisionsResponse> {
    const response = await this.listListingRevisionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each entry: `key`, `listingId`, `title`, `imageUrl`, `listingStatus`, `verb` (publish, delist or relist), `platforms` (null = every marketplace the listing is live on when it fires), `runAt` and `actionId` (the delist / relist booking; null for a publish). Default window: now to 31 days on, at most 62 days. `meta` holds the window. Book or move with POST /api/v1/listings/schedule, clear with POST /api/v1/listings/:id/unschedule.
   * List the scheduled queue: every publish, delist and relist booked in a window, soonest first.
   */
  async listListingScheduledRaw(requestParameters: ListListingScheduledRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingScheduledResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = (requestParameters.from as any).toISOString();
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = (requestParameters.to as any).toISOString();
    }

    if (requestParameters.verb !== undefined) {
      queryParameters['verb'] = requestParameters.verb;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/scheduled`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingScheduledResponseFromJSON(jsonValue));
  }

  /**
   * Each entry: `key`, `listingId`, `title`, `imageUrl`, `listingStatus`, `verb` (publish, delist or relist), `platforms` (null = every marketplace the listing is live on when it fires), `runAt` and `actionId` (the delist / relist booking; null for a publish). Default window: now to 31 days on, at most 62 days. `meta` holds the window. Book or move with POST /api/v1/listings/schedule, clear with POST /api/v1/listings/:id/unschedule.
   * List the scheduled queue: every publish, delist and relist booked in a window, soonest first.
   */
  async listListingScheduled(requestParameters: ListListingScheduledRequest = {}, initOverrides?: RequestInit): Promise<ListListingScheduledResponse> {
    const response = await this.listListingScheduledRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deterministic tag suggestions for one listing (brand, category, size, condition, colors, style tags, era words in the title); `known` = you already use the tag.
   */
  async listListingTagSuggestRaw(requestParameters: ListListingTagSuggestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingTagSuggestResponse>> {
    if (requestParameters.listingId === null || requestParameters.listingId === undefined) {
      throw new runtime.RequiredError('listingId','Required parameter requestParameters.listingId was null or undefined when calling listListingTagSuggest.');
    }

    const queryParameters: any = {};

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/tags/suggest`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingTagSuggestResponseFromJSON(jsonValue));
  }

  /**
   * Deterministic tag suggestions for one listing (brand, category, size, condition, colors, style tags, era words in the title); `known` = you already use the tag.
   */
  async listListingTagSuggest(requestParameters: ListListingTagSuggestRequest, initOverrides?: RequestInit): Promise<ListListingTagSuggestResponse> {
    const response = await this.listListingTagSuggestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your listing tags with how many listings carry each, most used first (case-insensitive; `q` filters).
   */
  async listListingTagsRaw(requestParameters: ListListingTagsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingTagsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/tags`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingTagsResponseFromJSON(jsonValue));
  }

  /**
   * Your listing tags with how many listings carry each, most used first (case-insensitive; `q` filters).
   */
  async listListingTags(requestParameters: ListListingTagsRequest = {}, initOverrides?: RequestInit): Promise<ListListingTagsResponse> {
    const response = await this.listListingTagsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each row carries `pricing`: `avgAsking` (average price across its active marketplace rows, per-platform overrides and price rules applied) and `avgSale` (average price per unit sold, refunds netted), each `{ amount, currency, count }` or null. Never averaged across currencies.
   * List active platform listings.
   */
  async listListingsRaw(requestParameters: ListListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.sku !== undefined) {
      queryParameters['sku'] = requestParameters.sku;
    }

    if (requestParameters.updatedSince !== undefined) {
      queryParameters['updatedSince'] = (requestParameters.updatedSince as any).toISOString();
    }

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.tag) {
      queryParameters['tag'] = requestParameters.tag;
    }

    if (requestParameters.stillLive !== undefined) {
      queryParameters['stillLive'] = requestParameters.stillLive;
    }

    if (requestParameters.assignee !== undefined) {
      queryParameters['assignee'] = requestParameters.assignee;
    }

    if (requestParameters.sortBy !== undefined) {
      queryParameters['sortBy'] = requestParameters.sortBy;
    }

    if (requestParameters.sortOrder !== undefined) {
      queryParameters['sortOrder'] = requestParameters.sortOrder;
    }

    if (requestParameters.listedDaysMin !== undefined) {
      queryParameters['listedDaysMin'] = requestParameters.listedDaysMin;
    }

    if (requestParameters.listedDaysMax !== undefined) {
      queryParameters['listedDaysMax'] = requestParameters.listedDaysMax;
    }

    if (requestParameters.noPriceChangeDays !== undefined) {
      queryParameters['noPriceChangeDays'] = requestParameters.noPriceChangeDays;
    }

    if (requestParameters.engagementMin !== undefined) {
      queryParameters['engagementMin'] = requestParameters.engagementMin;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingsResponseFromJSON(jsonValue));
  }

  /**
   * Each row carries `pricing`: `avgAsking` (average price across its active marketplace rows, per-platform overrides and price rules applied) and `avgSale` (average price per unit sold, refunds netted), each `{ amount, currency, count }` or null. Never averaged across currencies.
   * List active platform listings.
   */
  async listListings(requestParameters: ListListingsRequest = {}, initOverrides?: RequestInit): Promise<ListListingsResponse> {
    const response = await this.listListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The show’s shoppable clips, newest first: title, playback + thumbnail URLs, the range of the replay it was cut from and the listings it sells.
   */
  async listLiveStreamClipsRaw(requestParameters: ListLiveStreamClipsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLiveStreamClipsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listLiveStreamClips.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/clips`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLiveStreamClipsResponseFromJSON(jsonValue));
  }

  /**
   * The show’s shoppable clips, newest first: title, playback + thumbnail URLs, the range of the replay it was cut from and the listings it sells.
   */
  async listLiveStreamClips(requestParameters: ListLiveStreamClipsRequest, initOverrides?: RequestInit): Promise<ListLiveStreamClipsResponse> {
    const response = await this.listLiveStreamClipsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your live shows, newest scheduled first: status, cover, category, connection method and peak viewers.
   */
  async listLiveStreamsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLiveStreamsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLiveStreamsResponseFromJSON(jsonValue));
  }

  /**
   * Your live shows, newest scheduled first: status, cover, category, connection method and peak viewers.
   */
  async listLiveStreams(initOverrides?: RequestInit): Promise<ListLiveStreamsResponse> {
    const response = await this.listLiveStreamsRaw(initOverrides);
    return await response.value();
  }

  /**
   * A passport’s event history, newest first (never a buyer or a price).
   */
  async listPassportEventsRaw(requestParameters: ListPassportEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPassportEventsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listPassportEvents.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/{id}/events`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPassportEventsResponseFromJSON(jsonValue));
  }

  /**
   * A passport’s event history, newest first (never a buyer or a price).
   */
  async listPassportEvents(requestParameters: ListPassportEventsRequest, initOverrides?: RequestInit): Promise<ListPassportEventsResponse> {
    const response = await this.listPassportEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your printer agents (online, printers, default) and the passport label templates each can print.
   */
  async listPassportPrintTargetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPassportPrintTargetsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/print-targets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPassportPrintTargetsResponseFromJSON(jsonValue));
  }

  /**
   * Your printer agents (online, printers, default) and the passport label templates each can print.
   */
  async listPassportPrintTargets(initOverrides?: RequestInit): Promise<ListPassportPrintTargetsResponse> {
    const response = await this.listPassportPrintTargetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.
   */
  async listPassportsRaw(requestParameters: ListPassportsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPassportsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.custody !== undefined) {
      queryParameters['custody'] = requestParameters.custody;
    }

    if (requestParameters.tag !== undefined) {
      queryParameters['tag'] = requestParameters.tag;
    }

    if (requestParameters.printed !== undefined) {
      queryParameters['printed'] = requestParameters.printed;
    }

    if (requestParameters.itemId !== undefined) {
      queryParameters['itemId'] = requestParameters.itemId;
    }

    if (requestParameters.platformListingId !== undefined) {
      queryParameters['platformListingId'] = requestParameters.platformListingId;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPassportsResponseFromJSON(jsonValue));
  }

  /**
   * Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.
   */
  async listPassports(requestParameters: ListPassportsRequest = {}, initOverrides?: RequestInit): Promise<ListPassportsResponse> {
    const response = await this.listPassportsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What you offer for rent. Each offer carries `policy`: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with `returnPolicyOverride` when the offer writes its own return text.
   */
  async listRentalOffersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListRentalOffersResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/offers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListRentalOffersResponseFromJSON(jsonValue));
  }

  /**
   * What you offer for rent. Each offer carries `policy`: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with `returnPolicyOverride` when the offer writes its own return text.
   */
  async listRentalOffers(initOverrides?: RequestInit): Promise<ListRentalOffersResponse> {
    const response = await this.listRentalOffersRaw(initOverrides);
    return await response.value();
  }

  /**
   * List the sizes (variants) of a StockX catalog product.
   */
  async listStockxCatalogVariantsRaw(requestParameters: ListStockxCatalogVariantsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStockxCatalogVariantsResponse>> {
    if (requestParameters.productId === null || requestParameters.productId === undefined) {
      throw new runtime.RequiredError('productId','Required parameter requestParameters.productId was null or undefined when calling listStockxCatalogVariants.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stockx/catalog/{productId}/variants`.replace(`{${"productId"}}`, encodeURIComponent(String(requestParameters.productId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStockxCatalogVariantsResponseFromJSON(jsonValue));
  }

  /**
   * List the sizes (variants) of a StockX catalog product.
   */
  async listStockxCatalogVariants(requestParameters: ListStockxCatalogVariantsRequest, initOverrides?: RequestInit): Promise<ListStockxCatalogVariantsResponse> {
    const response = await this.listStockxCatalogVariantsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.
   */
  async listStoriesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStoriesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stories`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStoriesResponseFromJSON(jsonValue));
  }

  /**
   * Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.
   */
  async listStories(initOverrides?: RequestInit): Promise<ListStoriesResponse> {
    const response = await this.listStoriesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Auto-stories: stories Crossly posts for you (new_listings: the day’s new listings each evening; drop_starting: a drop in its last hour; price_drops: 3+ markdowns in a day; going_live: a live show starting). Each kind with enabled and the workflow behind it.
   */
  async listStoryAutoRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStoryAutoResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stories/auto`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStoryAutoResponseFromJSON(jsonValue));
  }

  /**
   * Auto-stories: stories Crossly posts for you (new_listings: the day’s new listings each evening; drop_starting: a drop in its last hour; price_drops: 3+ markdowns in a day; going_live: a live show starting). Each kind with enabled and the workflow behind it.
   */
  async listStoryAuto(initOverrides?: RequestInit): Promise<ListStoryAutoResponse> {
    const response = await this.listStoryAutoRaw(initOverrides);
    return await response.value();
  }

  /**
   * Edit an event. Omitted fields are unchanged; null clears.
   */
  async updateEventRaw(requestParameters: UpdateEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<EventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateEvent.');
    }

    if (requestParameters.updateEventRequest === null || requestParameters.updateEventRequest === undefined) {
      throw new runtime.RequiredError('updateEventRequest','Required parameter requestParameters.updateEventRequest was null or undefined when calling updateEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/events/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateEventRequestToJSON(requestParameters.updateEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => EventResponseFromJSON(jsonValue));
  }

  /**
   * Edit an event. Omitted fields are unchanged; null clears.
   */
  async updateEvent(requestParameters: UpdateEventOperationRequest, initOverrides?: RequestInit): Promise<EventResponse> {
    const response = await this.updateEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Tag your listings at points on a story or lookbook photo (shop the look). Replaces that photo’s tags; at most 12.
   */
  async updateHotspotRaw(requestParameters: UpdateHotspotOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateHotspotResponse>> {
    if (requestParameters.updateHotspotRequest === null || requestParameters.updateHotspotRequest === undefined) {
      throw new runtime.RequiredError('updateHotspotRequest','Required parameter requestParameters.updateHotspotRequest was null or undefined when calling updateHotspot.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/hotspots`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateHotspotRequestToJSON(requestParameters.updateHotspotRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateHotspotResponseFromJSON(jsonValue));
  }

  /**
   * Tag your listings at points on a story or lookbook photo (shop the look). Replaces that photo’s tags; at most 12.
   */
  async updateHotspot(requestParameters: UpdateHotspotOperationRequest, initOverrides?: RequestInit): Promise<UpdateHotspotResponse> {
    const response = await this.updateHotspotRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The fields to change go in `changes` (a sparse object, e.g. `{ \"changes\": { \"price\": 24.99 } }`). `data` is accepted as an alias of `changes` (the name create and bulk create use); sending both is a 400. Omit `platforms` to push the edit everywhere the listing is live.
   * Edit a listing and fan out update jobs to existing platform listings.
   */
  async updateListingRaw(requestParameters: UpdateListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateListingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateListing.');
    }

    if (requestParameters.updateListingRequest === null || requestParameters.updateListingRequest === undefined) {
      throw new runtime.RequiredError('updateListingRequest','Required parameter requestParameters.updateListingRequest was null or undefined when calling updateListing.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateListingRequestToJSON(requestParameters.updateListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateListingResponseFromJSON(jsonValue));
  }

  /**
   * The fields to change go in `changes` (a sparse object, e.g. `{ \"changes\": { \"price\": 24.99 } }`). `data` is accepted as an alias of `changes` (the name create and bulk create use); sending both is a 400. Omit `platforms` to push the edit everywhere the listing is live.
   * Edit a listing and fan out update jobs to existing platform listings.
   */
  async updateListing(requestParameters: UpdateListingOperationRequest, initOverrides?: RequestInit): Promise<UpdateListingResponse> {
    const response = await this.updateListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Assign many listings to a teammate, round robin across several, or unassign them (null).
   */
  async updateListingAssigneeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/assignee`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeResponseFromJSON(jsonValue));
  }

  /**
   * Assign many listings to a teammate, round robin across several, or unassign them (null).
   */
  async updateListingAssignee(initOverrides?: RequestInit): Promise<UpdateOrderAssigneeResponse> {
    const response = await this.updateListingAssigneeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Assign one listing to a teammate, or unassign it (null).
   */
  async updateListingAssigneeByIdRaw(requestParameters: UpdateListingAssigneeByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateListingAssigneeById.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/assignee`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeByIdResponseFromJSON(jsonValue));
  }

  /**
   * Assign one listing to a teammate, or unassign it (null).
   */
  async updateListingAssigneeById(requestParameters: UpdateListingAssigneeByIdRequest, initOverrides?: RequestInit): Promise<UpdateOrderAssigneeByIdResponse> {
    const response = await this.updateListingAssigneeByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace the store\'s saved listings CSV column presets ({ presets: [{ id?, name, columns: [{ key, header }] }] }).
   */
  async updateListingCsvPresetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateListingCsvPresetResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/csv/presets`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateListingCsvPresetResponseFromJSON(jsonValue));
  }

  /**
   * Replace the store\'s saved listings CSV column presets ({ presets: [{ id?, name, columns: [{ key, header }] }] }).
   */
  async updateListingCsvPreset(initOverrides?: RequestInit): Promise<UpdateListingCsvPresetResponse> {
    const response = await this.updateListingCsvPresetRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set a listing’s customs: HS code (6–10 digits), country of origin, and countries this item must not ship to on Crossly. Omitted fields are left alone; null (or [] for restrictedCountries) clears.
   */
  async updateListingCustomRaw(requestParameters: UpdateListingCustomOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateListingCustomResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateListingCustom.');
    }

    if (requestParameters.updateListingCustomRequest === null || requestParameters.updateListingCustomRequest === undefined) {
      throw new runtime.RequiredError('updateListingCustomRequest','Required parameter requestParameters.updateListingCustomRequest was null or undefined when calling updateListingCustom.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/customs`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateListingCustomRequestToJSON(requestParameters.updateListingCustomRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateListingCustomResponseFromJSON(jsonValue));
  }

  /**
   * Set a listing’s customs: HS code (6–10 digits), country of origin, and countries this item must not ship to on Crossly. Omitted fields are left alone; null (or [] for restrictedCountries) clears.
   */
  async updateListingCustom(requestParameters: UpdateListingCustomOperationRequest, initOverrides?: RequestInit): Promise<UpdateListingCustomResponse> {
    const response = await this.updateListingCustomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only the fields sent change. `ai` merges one level deep (`{ ai: { tone: \"friendly\" } }` keeps the rest); `ai.templates` (at most 10, each { id?, name, prompt }; a template without an id gets one), `marketplaceFooters`, `defaultMarketplaces` and `photoFit` (marketplace id → none | crop | pad_white | pad_black) replace the whole list or map. Unknown keys are a 400. Send `expectedVersion` to refuse a save over a newer one (409). Returns the listing defaults.
   * Update the store\'s listing defaults.
   */
  async updateListingDefaultRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateListingDefaultResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listing-defaults`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateListingDefaultResponseFromJSON(jsonValue));
  }

  /**
   * Only the fields sent change. `ai` merges one level deep (`{ ai: { tone: \"friendly\" } }` keeps the rest); `ai.templates` (at most 10, each { id?, name, prompt }; a template without an id gets one), `marketplaceFooters`, `defaultMarketplaces` and `photoFit` (marketplace id → none | crop | pad_white | pad_black) replace the whole list or map. Unknown keys are a 400. Send `expectedVersion` to refuse a save over a newer one (409). Returns the listing defaults.
   * Update the store\'s listing defaults.
   */
  async updateListingDefault(initOverrides?: RequestInit): Promise<UpdateListingDefaultResponse> {
    const response = await this.updateListingDefaultRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set one marketplace copy\'s price (e.g. the ebay.com copy of a listing also live on ebay.co.uk), in that copy\'s own currency.
   */
  async updateListingPlatformListingRaw(requestParameters: UpdateListingPlatformListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateListingPlatformListingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateListingPlatformListing.');
    }

    if (requestParameters.plId === null || requestParameters.plId === undefined) {
      throw new runtime.RequiredError('plId','Required parameter requestParameters.plId was null or undefined when calling updateListingPlatformListing.');
    }

    if (requestParameters.updateListingPlatformListingRequest === null || requestParameters.updateListingPlatformListingRequest === undefined) {
      throw new runtime.RequiredError('updateListingPlatformListingRequest','Required parameter requestParameters.updateListingPlatformListingRequest was null or undefined when calling updateListingPlatformListing.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listings/{id}/platform-listings/{plId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"plId"}}`, encodeURIComponent(String(requestParameters.plId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateListingPlatformListingRequestToJSON(requestParameters.updateListingPlatformListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateListingPlatformListingResponseFromJSON(jsonValue));
  }

  /**
   * Set one marketplace copy\'s price (e.g. the ebay.com copy of a listing also live on ebay.co.uk), in that copy\'s own currency.
   */
  async updateListingPlatformListing(requestParameters: UpdateListingPlatformListingOperationRequest, initOverrides?: RequestInit): Promise<UpdateListingPlatformListingResponse> {
    const response = await this.updateListingPlatformListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only the fields sent change ({ platform? (a marketplace id or \"all\", default all), pattern (≤ 200 characters), match? (word: the whole word or phrase, any case | regex: your own pattern, any case), fields? (title, description, tags, brand; [] = all), severity? (warn | block: a block hit stops that marketplace\'s publish), note?, enabled? }). A built-in (`default:<key>`) takes only `enabled` and `severity`. Returns the rule.
   * Change a word alert.
   */
  async updateListingWordRuleRaw(requestParameters: UpdateListingWordRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingWordRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateListingWordRule.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/listing-word-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingWordRuleResponseFromJSON(jsonValue));
  }

  /**
   * Only the fields sent change ({ platform? (a marketplace id or \"all\", default all), pattern (≤ 200 characters), match? (word: the whole word or phrase, any case | regex: your own pattern, any case), fields? (title, description, tags, brand; [] = all), severity? (warn | block: a block hit stops that marketplace\'s publish), note?, enabled? }). A built-in (`default:<key>`) takes only `enabled` and `severity`. Returns the rule.
   * Change a word alert.
   */
  async updateListingWordRule(requestParameters: UpdateListingWordRuleRequest, initOverrides?: RequestInit): Promise<CreateListingWordRuleResponse> {
    const response = await this.updateListingWordRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a simulcast destination: label, rtmpUrl, streamKey (replaces the saved key) or enabled (on for new shows).
   */
  async updateLiveDestinationRaw(requestParameters: UpdateLiveDestinationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LiveDestinationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLiveDestination.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live/destinations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLiveDestinationRequestToJSON(requestParameters.updateLiveDestinationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LiveDestinationResponseFromJSON(jsonValue));
  }

  /**
   * Change a simulcast destination: label, rtmpUrl, streamKey (replaces the saved key) or enabled (on for new shows).
   */
  async updateLiveDestination(requestParameters: UpdateLiveDestinationOperationRequest, initOverrides?: RequestInit): Promise<LiveDestinationResponse> {
    const response = await this.updateLiveDestinationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.
   */
  async updateLiveSettingRaw(requestParameters: UpdateLiveSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLiveSettingRequestToJSON(requestParameters.updateLiveSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveSettingResponseFromJSON(jsonValue));
  }

  /**
   * Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.
   */
  async updateLiveSetting(requestParameters: UpdateLiveSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<GetLiveSettingResponse> {
    const response = await this.updateLiveSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).
   */
  async updateLiveStreamRaw(requestParameters: UpdateLiveStreamOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LiveStreamResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLiveStream.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLiveStreamRequestToJSON(requestParameters.updateLiveStreamRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LiveStreamResponseFromJSON(jsonValue));
  }

  /**
   * Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).
   */
  async updateLiveStream(requestParameters: UpdateLiveStreamOperationRequest, initOverrides?: RequestInit): Promise<LiveStreamResponse> {
    const response = await this.updateLiveStreamRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Choose where the show is re-broadcast: destinationIds replaces the set. On a live show a newly chosen destination starts at once and a dropped one stops; refused once the show has ended.
   */
  async updateLiveStreamDestinationRaw(requestParameters: UpdateLiveStreamDestinationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamDestinationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLiveStreamDestination.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/destinations`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLiveStreamDestinationRequestToJSON(requestParameters.updateLiveStreamDestinationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamDestinationResponseFromJSON(jsonValue));
  }

  /**
   * Choose where the show is re-broadcast: destinationIds replaces the set. On a live show a newly chosen destination starts at once and a dropped one stops; refused once the show has ended.
   */
  async updateLiveStreamDestination(requestParameters: UpdateLiveStreamDestinationOperationRequest, initOverrides?: RequestInit): Promise<GetLiveStreamDestinationResponse> {
    const response = await this.updateLiveStreamDestinationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a live show’s lineup: your Crossly listings, in the order you will sell them. Buyers see it before they join; a sale of a lineup item while the show is live is recorded at its replay moment. `fromVault` names the items that ship from your Crossly vault (each listing’s inventory item needs a unit you sent in; omitted = every item keeps its source): when one sells the vault ships it, you never pack it.
   */
  async updateLiveStreamLineupRaw(requestParameters: UpdateLiveStreamLineupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateLiveStreamLineupResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLiveStreamLineup.');
    }

    if (requestParameters.updateLiveStreamLineupRequest === null || requestParameters.updateLiveStreamLineupRequest === undefined) {
      throw new runtime.RequiredError('updateLiveStreamLineupRequest','Required parameter requestParameters.updateLiveStreamLineupRequest was null or undefined when calling updateLiveStreamLineup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/lineup`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLiveStreamLineupRequestToJSON(requestParameters.updateLiveStreamLineupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateLiveStreamLineupResponseFromJSON(jsonValue));
  }

  /**
   * Set a live show’s lineup: your Crossly listings, in the order you will sell them. Buyers see it before they join; a sale of a lineup item while the show is live is recorded at its replay moment. `fromVault` names the items that ship from your Crossly vault (each listing’s inventory item needs a unit you sent in; omitted = every item keeps its source): when one sells the vault ships it, you never pack it.
   */
  async updateLiveStreamLineup(requestParameters: UpdateLiveStreamLineupOperationRequest, initOverrides?: RequestInit): Promise<UpdateLiveStreamLineupResponse> {
    const response = await this.updateLiveStreamLineupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a show’s own promo toggles (story, push, email, shareCard); null for a key goes back to the store default. Refused once the show has ended.
   */
  async updateLiveStreamPromoteRaw(requestParameters: UpdateLiveStreamPromoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamPromoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLiveStreamPromote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/promote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLiveStreamPromoteRequestToJSON(requestParameters.updateLiveStreamPromoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamPromoteResponseFromJSON(jsonValue));
  }

  /**
   * Set a show’s own promo toggles (story, push, email, shareCard); null for a key goes back to the store default. Refused once the show has ended.
   */
  async updateLiveStreamPromote(requestParameters: UpdateLiveStreamPromoteOperationRequest, initOverrides?: RequestInit): Promise<GetLiveStreamPromoteResponse> {
    const response = await this.updateLiveStreamPromoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change your store’s live show promo defaults. Keys left out keep their value; email needs emailLookbookId (one of your lookbooks) and emailFooterAddress.
   */
  async updateLiveStreamPromoteSettingRaw(requestParameters: UpdateLiveStreamPromoteSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLiveStreamPromoteSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/promote-settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLiveStreamPromoteSettingRequestToJSON(requestParameters.updateLiveStreamPromoteSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLiveStreamPromoteSettingResponseFromJSON(jsonValue));
  }

  /**
   * Change your store’s live show promo defaults. Keys left out keep their value; email needs emailLookbookId (one of your lookbooks) and emailFooterAddress.
   */
  async updateLiveStreamPromoteSetting(requestParameters: UpdateLiveStreamPromoteSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<GetLiveStreamPromoteSettingResponse> {
    const response = await this.updateLiveStreamPromoteSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).
   */
  async updatePassportRaw(requestParameters: UpdatePassportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdatePassportResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updatePassport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePassportRequestToJSON(requestParameters.updatePassportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdatePassportResponseFromJSON(jsonValue));
  }

  /**
   * Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).
   */
  async updatePassport(requestParameters: UpdatePassportOperationRequest, initOverrides?: RequestInit): Promise<UpdatePassportResponse> {
    const response = await this.updatePassportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Move a draft to a step, pick its label template, add items or remove draft passports.
   */
  async updatePassportDraftRaw(requestParameters: UpdatePassportDraftOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PassportDraftResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updatePassportDraft.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/passports/drafts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePassportDraftRequestToJSON(requestParameters.updatePassportDraftRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PassportDraftResponseFromJSON(jsonValue));
  }

  /**
   * Move a draft to a step, pick its label template, add items or remove draft passports.
   */
  async updatePassportDraft(requestParameters: UpdatePassportDraftOperationRequest, initOverrides?: RequestInit): Promise<PassportDraftResponse> {
    const response = await this.updatePassportDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn own-price match and/or layaway on or off for every one of your stores. One store: PUT /v1/storefronts/{id}/settings.
   */
  async updatePricingSettingRaw(requestParameters: UpdatePricingSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPricingSettingResponse>> {
    if (requestParameters.updatePricingSettingRequest === null || requestParameters.updatePricingSettingRequest === undefined) {
      throw new runtime.RequiredError('updatePricingSettingRequest','Required parameter requestParameters.updatePricingSettingRequest was null or undefined when calling updatePricingSetting.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/pricing/settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePricingSettingRequestToJSON(requestParameters.updatePricingSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPricingSettingResponseFromJSON(jsonValue));
  }

  /**
   * Turn own-price match and/or layaway on or off for every one of your stores. One store: PUT /v1/storefronts/{id}/settings.
   */
  async updatePricingSetting(requestParameters: UpdatePricingSettingOperationRequest, initOverrides?: RequestInit): Promise<GetPricingSettingResponse> {
    const response = await this.updatePricingSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.
   */
  async updateRentalOfferRaw(requestParameters: UpdateRentalOfferOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateRentalOfferResponse>> {
    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling updateRentalOffer.');
    }

    if (requestParameters.updateRentalOfferRequest === null || requestParameters.updateRentalOfferRequest === undefined) {
      throw new runtime.RequiredError('updateRentalOfferRequest','Required parameter requestParameters.updateRentalOfferRequest was null or undefined when calling updateRentalOffer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/offers/{platformListingId}`.replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateRentalOfferRequestToJSON(requestParameters.updateRentalOfferRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateRentalOfferResponseFromJSON(jsonValue));
  }

  /**
   * Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.
   */
  async updateRentalOffer(requestParameters: UpdateRentalOfferOperationRequest, initOverrides?: RequestInit): Promise<UpdateRentalOfferResponse> {
    const response = await this.updateRentalOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).
   */
  async updateRentalSettingRaw(requestParameters: UpdateRentalSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRentalSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateRentalSettingRequestToJSON(requestParameters.updateRentalSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRentalSettingResponseFromJSON(jsonValue));
  }

  /**
   * Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).
   */
  async updateRentalSetting(requestParameters: UpdateRentalSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<GetRentalSettingResponse> {
    const response = await this.updateRentalSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn one auto-story kind on or off: { enabled }. The first switch-on creates its workflow from the template (active); later switches flip it, keeping your edits.
   */
  async updateStoryAutoRaw(requestParameters: UpdateStoryAutoRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateStoryAutoResponse>> {
    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling updateStoryAuto.');
    }

    if (requestParameters.enabledRequest === null || requestParameters.enabledRequest === undefined) {
      throw new runtime.RequiredError('enabledRequest','Required parameter requestParameters.enabledRequest was null or undefined when calling updateStoryAuto.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/stories/auto/{kind}`.replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: EnabledRequestToJSON(requestParameters.enabledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateStoryAutoResponseFromJSON(jsonValue));
  }

  /**
   * Turn one auto-story kind on or off: { enabled }. The first switch-on creates its workflow from the template (active); later switches flip it, keeping your edits.
   */
  async updateStoryAuto(requestParameters: UpdateStoryAutoRequest, initOverrides?: RequestInit): Promise<UpdateStoryAutoResponse> {
    const response = await this.updateStoryAutoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Retitle a group, rename its axis, or change a group\'s purchase rule (written into every member\'s description).
   */
  async updateVariationGroupRaw(requestParameters: UpdateVariationGroupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVariationGroupResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateVariationGroup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/variation-groups/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateVariationGroupRequestToJSON(requestParameters.updateVariationGroupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVariationGroupResponseFromJSON(jsonValue));
  }

  /**
   * Retitle a group, rename its axis, or change a group\'s purchase rule (written into every member\'s description).
   */
  async updateVariationGroup(requestParameters: UpdateVariationGroupOperationRequest, initOverrides?: RequestInit): Promise<CreateVariationGroupResponse> {
    const response = await this.updateVariationGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListListingChangeSetsSourceEnum {
  Api = 'api',
  Workflow = 'workflow',
  Mcp = 'mcp',
  Grid = 'grid',
  Editor = 'editor',
  BulkEdit = 'bulk_edit',
  AiImprove = 'ai_improve',
  Repricer = 'repricer',
  Restore = 'restore',
  Revert = 'revert'
}
export enum ListListingDelistOutcomesStatusEnum {
  All = 'all',
  Failed = 'failed',
  Pending = 'pending',
  Done = 'done'
}
export enum ListListingIssuesTypeEnum {
  All = 'all',
  SoldButLive = 'sold_but_live',
  PartiallyDelisted = 'partially_delisted',
  QtyMismatch = 'qty_mismatch',
  PriceDrift = 'price_drift',
  MissingSku = 'missing_sku',
  PublishFailed = 'publish_failed',
  StaleSync = 'stale_sync',
  UnlinkedLive = 'unlinked_live'
}
export enum ListListingProposalsStatusEnum {
  All = 'all',
  Open = 'open',
  Closed = 'closed'
}
export enum ListListingProposalsSourceEnum {
  Api = 'api',
  Manual = 'manual',
  Workflow = 'workflow',
  Mcp = 'mcp',
  AiBulk = 'ai_bulk'
}
export enum ListListingPublishTasksStateEnum {
  Active = 'active',
  Failed = 'failed',
  Done = 'done'
}
export enum ListListingScheduledVerbEnum {
  Publish = 'publish',
  Delist = 'delist',
  Relist = 'relist'
}
export enum ListListingsKindEnum {
  Physical = 'physical',
  Web3 = 'web3'
}
export enum ListListingsSortByEnum {
  CreatedAt = 'created_at',
  UpdatedAt = 'updated_at',
  Price = 'price',
  Health = 'health',
  DaysListed = 'days_listed',
  LastPriceChange = 'last_price_change',
  Likes = 'likes',
  Watchers = 'watchers',
  Views = 'views'
}
export enum ListListingsSortOrderEnum {
  Asc = 'asc',
  Desc = 'desc'
}
export enum ListPassportsStatusEnum {
  Active = 'active',
  Draft = 'draft',
  Revoked = 'revoked'
}
export enum ListPassportsCustodyEnum {
  InVault = 'in_vault',
  WithSeller = 'with_seller',
  ToVault = 'to_vault',
  WithOwner = 'with_owner'
}
export enum ListPassportsTagEnum {
  None = 'none',
  Bound = 'bound'
}
export enum ListPassportsPrintedEnum {
  No = 'no',
  Yes = 'yes'
}
