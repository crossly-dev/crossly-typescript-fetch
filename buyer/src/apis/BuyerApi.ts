import * as runtime from '../runtime.ts';
import {
  BuyerBoardResponse,
  BuyerBoardResponseFromJSON,
  BuyerBoardResponseToJSON,
  BuyerCartResponse,
  BuyerCartResponseFromJSON,
  BuyerCartResponseToJSON,
  BuyerCompanyResponse,
  BuyerCompanyResponseFromJSON,
  BuyerCompanyResponseToJSON,
  BuyerHomeResponse,
  BuyerHomeResponseFromJSON,
  BuyerHomeResponseToJSON,
  BuyerLayawayResponse,
  BuyerLayawayResponseFromJSON,
  BuyerLayawayResponseToJSON,
  BuyerRegistryResponse,
  BuyerRegistryResponseFromJSON,
  BuyerRegistryResponseToJSON,
  BuyerRentalResponse,
  BuyerRentalResponseFromJSON,
  BuyerRentalResponseToJSON,
  BuyerResponse,
  BuyerResponseFromJSON,
  BuyerResponseToJSON,
  BuyerResponse2,
  BuyerResponse2FromJSON,
  BuyerResponse2ToJSON,
  BuyerResponse3,
  BuyerResponse3FromJSON,
  BuyerResponse3ToJSON,
  BuyerWholesaleOrderSheetResponse,
  BuyerWholesaleOrderSheetResponseFromJSON,
  BuyerWholesaleOrderSheetResponseToJSON,
  BuyerWholesaleQuoteResponse,
  BuyerWholesaleQuoteResponseFromJSON,
  BuyerWholesaleQuoteResponseToJSON,
  CreateBuyerActivityRequest,
  CreateBuyerActivityRequestFromJSON,
  CreateBuyerActivityRequestToJSON,
  CreateBuyerActivityResponse,
  CreateBuyerActivityResponseFromJSON,
  CreateBuyerActivityResponseToJSON,
  CreateBuyerAuctionBidRequest,
  CreateBuyerAuctionBidRequestFromJSON,
  CreateBuyerAuctionBidRequestToJSON,
  CreateBuyerAuctionBidResponse,
  CreateBuyerAuctionBidResponseFromJSON,
  CreateBuyerAuctionBidResponseToJSON,
  CreateBuyerAuctionPayResponse,
  CreateBuyerAuctionPayResponseFromJSON,
  CreateBuyerAuctionPayResponseToJSON,
  CreateBuyerAuctionRetractRequest,
  CreateBuyerAuctionRetractRequestFromJSON,
  CreateBuyerAuctionRetractRequestToJSON,
  CreateBuyerAuctionRetractResponse,
  CreateBuyerAuctionRetractResponseFromJSON,
  CreateBuyerAuctionRetractResponseToJSON,
  CreateBuyerBoardItemRequest,
  CreateBuyerBoardItemRequestFromJSON,
  CreateBuyerBoardItemRequestToJSON,
  CreateBuyerBoardRequest,
  CreateBuyerBoardRequestFromJSON,
  CreateBuyerBoardRequestToJSON,
  CreateBuyerBoardResponse,
  CreateBuyerBoardResponseFromJSON,
  CreateBuyerBoardResponseToJSON,
  CreateBuyerBreakSpotHoldResponse,
  CreateBuyerBreakSpotHoldResponseFromJSON,
  CreateBuyerBreakSpotHoldResponseToJSON,
  CreateBuyerCartItemRequest,
  CreateBuyerCartItemRequestFromJSON,
  CreateBuyerCartItemRequestToJSON,
  CreateBuyerCartItemResponse,
  CreateBuyerCartItemResponseFromJSON,
  CreateBuyerCartItemResponseToJSON,
  CreateBuyerCartOptimizerRequest,
  CreateBuyerCartOptimizerRequestFromJSON,
  CreateBuyerCartOptimizerRequestToJSON,
  CreateBuyerCartOptimizerResponse,
  CreateBuyerCartOptimizerResponseFromJSON,
  CreateBuyerCartOptimizerResponseToJSON,
  CreateBuyerCartQuoteRequest,
  CreateBuyerCartQuoteRequestFromJSON,
  CreateBuyerCartQuoteRequestToJSON,
  CreateBuyerCartQuoteResponse,
  CreateBuyerCartQuoteResponseFromJSON,
  CreateBuyerCartQuoteResponseToJSON,
  CreateBuyerCaseCounterRequest,
  CreateBuyerCaseCounterRequestFromJSON,
  CreateBuyerCaseCounterRequestToJSON,
  CreateBuyerCaseMessageRequest,
  CreateBuyerCaseMessageRequestFromJSON,
  CreateBuyerCaseMessageRequestToJSON,
  CreateBuyerCaseRespondRequest,
  CreateBuyerCaseRespondRequestFromJSON,
  CreateBuyerCaseRespondRequestToJSON,
  CreateBuyerCatalogListingRentalQuoteResponse,
  CreateBuyerCatalogListingRentalQuoteResponseFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseToJSON,
  CreateBuyerCatalogListingRentalRequest,
  CreateBuyerCatalogListingRentalRequestFromJSON,
  CreateBuyerCatalogListingRentalRequestToJSON,
  CreateBuyerCatalogListingRentalResponse,
  CreateBuyerCatalogListingRentalResponseFromJSON,
  CreateBuyerCatalogListingRentalResponseToJSON,
  CreateBuyerCatalogListingVideoRequestRequest,
  CreateBuyerCatalogListingVideoRequestRequestFromJSON,
  CreateBuyerCatalogListingVideoRequestRequestToJSON,
  CreateBuyerCatalogListingVideoRequestResponse,
  CreateBuyerCatalogListingVideoRequestResponseFromJSON,
  CreateBuyerCatalogListingVideoRequestResponseToJSON,
  CreateBuyerCompanyApprovalResponse,
  CreateBuyerCompanyApprovalResponseFromJSON,
  CreateBuyerCompanyApprovalResponseToJSON,
  CreateBuyerConversationJoinResponse,
  CreateBuyerConversationJoinResponseFromJSON,
  CreateBuyerConversationJoinResponseToJSON,
  CreateBuyerEventRsvpRequest,
  CreateBuyerEventRsvpRequestFromJSON,
  CreateBuyerEventRsvpRequestToJSON,
  CreateBuyerEventRsvpResponse,
  CreateBuyerEventRsvpResponseFromJSON,
  CreateBuyerEventRsvpResponseToJSON,
  CreateBuyerFeedbackRequest,
  CreateBuyerFeedbackRequestFromJSON,
  CreateBuyerFeedbackRequestToJSON,
  CreateBuyerFeedbackResponse,
  CreateBuyerFeedbackResponseFromJSON,
  CreateBuyerFeedbackResponseToJSON,
  CreateBuyerFollowingSellerSeenRequest,
  CreateBuyerFollowingSellerSeenRequestFromJSON,
  CreateBuyerFollowingSellerSeenRequestToJSON,
  CreateBuyerFollowingSellerSeenResponse,
  CreateBuyerFollowingSellerSeenResponseFromJSON,
  CreateBuyerFollowingSellerSeenResponseToJSON,
  CreateBuyerGiftCardRedeemRequest,
  CreateBuyerGiftCardRedeemRequestFromJSON,
  CreateBuyerGiftCardRedeemRequestToJSON,
  CreateBuyerGiftCardRedeemResponse,
  CreateBuyerGiftCardRedeemResponseFromJSON,
  CreateBuyerGiftCardRedeemResponseToJSON,
  CreateBuyerGiftCardRequest,
  CreateBuyerGiftCardRequestFromJSON,
  CreateBuyerGiftCardRequestToJSON,
  CreateBuyerGiftCardResponse,
  CreateBuyerGiftCardResponseFromJSON,
  CreateBuyerGiftCardResponseToJSON,
  CreateBuyerGroupBuyJoinResponse,
  CreateBuyerGroupBuyJoinResponseFromJSON,
  CreateBuyerGroupBuyJoinResponseToJSON,
  CreateBuyerLayawayPayRequest,
  CreateBuyerLayawayPayRequestFromJSON,
  CreateBuyerLayawayPayRequestToJSON,
  CreateBuyerListingSplitResponse,
  CreateBuyerListingSplitResponseFromJSON,
  CreateBuyerListingSplitResponseToJSON,
  CreateBuyerListingTryOnRequest,
  CreateBuyerListingTryOnRequestFromJSON,
  CreateBuyerListingTryOnRequestToJSON,
  CreateBuyerListingTryOnResponse,
  CreateBuyerListingTryOnResponseFromJSON,
  CreateBuyerListingTryOnResponseToJSON,
  CreateBuyerLoyaltyRewardRedeemResponse,
  CreateBuyerLoyaltyRewardRedeemResponseFromJSON,
  CreateBuyerLoyaltyRewardRedeemResponseToJSON,
  CreateBuyerMarketBidResponse,
  CreateBuyerMarketBidResponseFromJSON,
  CreateBuyerMarketBidResponseToJSON,
  CreateBuyerOfferRequest,
  CreateBuyerOfferRequestFromJSON,
  CreateBuyerOfferRequestToJSON,
  CreateBuyerOfferRespondRequest,
  CreateBuyerOfferRespondRequestFromJSON,
  CreateBuyerOfferRespondRequestToJSON,
  CreateBuyerOfferRespondResponse,
  CreateBuyerOfferRespondResponseFromJSON,
  CreateBuyerOfferRespondResponseToJSON,
  CreateBuyerOfferResponse,
  CreateBuyerOfferResponseFromJSON,
  CreateBuyerOfferResponseToJSON,
  CreateBuyerOrderCancelResponse,
  CreateBuyerOrderCancelResponseFromJSON,
  CreateBuyerOrderCancelResponseToJSON,
  CreateBuyerOrderInrRequest,
  CreateBuyerOrderInrRequestFromJSON,
  CreateBuyerOrderInrRequestToJSON,
  CreateBuyerOrderInrResponse,
  CreateBuyerOrderInrResponseFromJSON,
  CreateBuyerOrderInrResponseToJSON,
  CreateBuyerOrderReceivedResponse,
  CreateBuyerOrderReceivedResponseFromJSON,
  CreateBuyerOrderReceivedResponseToJSON,
  CreateBuyerOrderTipResponse,
  CreateBuyerOrderTipResponseFromJSON,
  CreateBuyerOrderTipResponseToJSON,
  CreateBuyerPackFairnessRotateRequest,
  CreateBuyerPackFairnessRotateRequestFromJSON,
  CreateBuyerPackFairnessRotateRequestToJSON,
  CreateBuyerPackOpenRequest,
  CreateBuyerPackOpenRequestFromJSON,
  CreateBuyerPackOpenRequestToJSON,
  CreateBuyerPackOpenResponse,
  CreateBuyerPackOpenResponseFromJSON,
  CreateBuyerPackOpenResponseToJSON,
  CreateBuyerPackOpeningSellBackResponse,
  CreateBuyerPackOpeningSellBackResponseFromJSON,
  CreateBuyerPackOpeningSellBackResponseToJSON,
  CreateBuyerPassportClaimRequest,
  CreateBuyerPassportClaimRequestFromJSON,
  CreateBuyerPassportClaimRequestToJSON,
  CreateBuyerProtectionPlanCancelResponse,
  CreateBuyerProtectionPlanCancelResponseFromJSON,
  CreateBuyerProtectionPlanCancelResponseToJSON,
  CreateBuyerPurchaseFitRequest,
  CreateBuyerPurchaseFitRequestFromJSON,
  CreateBuyerPurchaseFitRequestToJSON,
  CreateBuyerRegistryGiftThankedRequest,
  CreateBuyerRegistryGiftThankedRequestFromJSON,
  CreateBuyerRegistryGiftThankedRequestToJSON,
  CreateBuyerRegistryGiftThankedResponse,
  CreateBuyerRegistryGiftThankedResponseFromJSON,
  CreateBuyerRegistryGiftThankedResponseToJSON,
  CreateBuyerRegistryRequest,
  CreateBuyerRegistryRequestFromJSON,
  CreateBuyerRegistryRequestToJSON,
  CreateBuyerRegistryResponse,
  CreateBuyerRegistryResponseFromJSON,
  CreateBuyerRegistryResponseToJSON,
  CreateBuyerRentalArrivalPhotoRequest,
  CreateBuyerRentalArrivalPhotoRequestFromJSON,
  CreateBuyerRentalArrivalPhotoRequestToJSON,
  CreateBuyerRentalBuyoutResponse,
  CreateBuyerRentalBuyoutResponseFromJSON,
  CreateBuyerRentalBuyoutResponseToJSON,
  CreateBuyerRentalClaimResponseRequest,
  CreateBuyerRentalClaimResponseRequestFromJSON,
  CreateBuyerRentalClaimResponseRequestToJSON,
  CreateBuyerRentalExtensionPayResponse,
  CreateBuyerRentalExtensionPayResponseFromJSON,
  CreateBuyerRentalExtensionPayResponseToJSON,
  CreateBuyerRentalExtensionRequest,
  CreateBuyerRentalExtensionRequestFromJSON,
  CreateBuyerRentalExtensionRequestToJSON,
  CreateBuyerRentalExtensionResponse,
  CreateBuyerRentalExtensionResponseFromJSON,
  CreateBuyerRentalExtensionResponseToJSON,
  CreateBuyerRentalIdentityStartResponse,
  CreateBuyerRentalIdentityStartResponseFromJSON,
  CreateBuyerRentalIdentityStartResponseToJSON,
  CreateBuyerRentalReturnShippedRequest,
  CreateBuyerRentalReturnShippedRequestFromJSON,
  CreateBuyerRentalReturnShippedRequestToJSON,
  CreateBuyerSellerClubJoinResponse,
  CreateBuyerSellerClubJoinResponseFromJSON,
  CreateBuyerSellerClubJoinResponseToJSON,
  CreateBuyerSellerReportRequest,
  CreateBuyerSellerReportRequestFromJSON,
  CreateBuyerSellerReportRequestToJSON,
  CreateBuyerStoreReportResponse,
  CreateBuyerStoreReportResponseFromJSON,
  CreateBuyerStoreReportResponseToJSON,
  CreateBuyerTogetherResponse,
  CreateBuyerTogetherResponseFromJSON,
  CreateBuyerTogetherResponseToJSON,
  CreateBuyerTotalRequestRequest,
  CreateBuyerTotalRequestRequestFromJSON,
  CreateBuyerTotalRequestRequestToJSON,
  CreateBuyerTotalRequestResponse,
  CreateBuyerTotalRequestResponseFromJSON,
  CreateBuyerTotalRequestResponseToJSON,
  CreateBuyerVaultListRequest,
  CreateBuyerVaultListRequestFromJSON,
  CreateBuyerVaultListRequestToJSON,
  CreateBuyerVaultListResponse,
  CreateBuyerVaultListResponseFromJSON,
  CreateBuyerVaultListResponseToJSON,
  CreateBuyerVaultWithdrawRequest,
  CreateBuyerVaultWithdrawRequestFromJSON,
  CreateBuyerVaultWithdrawRequestToJSON,
  CreateBuyerVaultWithdrawResponse,
  CreateBuyerVaultWithdrawResponseFromJSON,
  CreateBuyerVaultWithdrawResponseToJSON,
  CreateBuyerWholesaleCatalogApplyResponse,
  CreateBuyerWholesaleCatalogApplyResponseFromJSON,
  CreateBuyerWholesaleCatalogApplyResponseToJSON,
  CreateBuyerWholesaleFreightRequestResponse,
  CreateBuyerWholesaleFreightRequestResponseFromJSON,
  CreateBuyerWholesaleFreightRequestResponseToJSON,
  CreateBuyerWholesaleInvoicePayLinkResponse,
  CreateBuyerWholesaleInvoicePayLinkResponseFromJSON,
  CreateBuyerWholesaleInvoicePayLinkResponseToJSON,
  CreateBuyerWholesaleQuoteAcceptResponse,
  CreateBuyerWholesaleQuoteAcceptResponseFromJSON,
  CreateBuyerWholesaleQuoteAcceptResponseToJSON,
  CreateBuyerWholesaleUploadValidateResponse,
  CreateBuyerWholesaleUploadValidateResponseFromJSON,
  CreateBuyerWholesaleUploadValidateResponseToJSON,
  CreateBuyerWishlistInviteResponse,
  CreateBuyerWishlistInviteResponseFromJSON,
  CreateBuyerWishlistInviteResponseToJSON,
  CreateBuyerWishlistItemRequest,
  CreateBuyerWishlistItemRequestFromJSON,
  CreateBuyerWishlistItemRequestToJSON,
  CreateBuyerWishlistJoinResponse,
  CreateBuyerWishlistJoinResponseFromJSON,
  CreateBuyerWishlistJoinResponseToJSON,
  CreateBuyerWishlistRequest,
  CreateBuyerWishlistRequestFromJSON,
  CreateBuyerWishlistRequestToJSON,
  CreateBuyerWishlistResponse,
  CreateBuyerWishlistResponseFromJSON,
  CreateBuyerWishlistResponseToJSON,
  CreateBuyerWishlistShareRequest,
  CreateBuyerWishlistShareRequestFromJSON,
  CreateBuyerWishlistShareRequestToJSON,
  CreateBuyerWishlistShareResponse,
  CreateBuyerWishlistShareResponseFromJSON,
  CreateBuyerWishlistShareResponseToJSON,
  DeleteBuyerTryOnResponse,
  DeleteBuyerTryOnResponseFromJSON,
  DeleteBuyerTryOnResponseToJSON,
  DeleteBuyerWholesaleOrderSheetResponse,
  DeleteBuyerWholesaleOrderSheetResponseFromJSON,
  DeleteBuyerWholesaleOrderSheetResponseToJSON,
  DeleteBuyerWishlistItemResponse,
  DeleteBuyerWishlistItemResponseFromJSON,
  DeleteBuyerWishlistItemResponseToJSON,
  GetBuyerAuctionMeResponse,
  GetBuyerAuctionMeResponseFromJSON,
  GetBuyerAuctionMeResponseToJSON,
  GetBuyerBadgeResponse,
  GetBuyerBadgeResponseFromJSON,
  GetBuyerBadgeResponseToJSON,
  GetBuyerBreakResponse,
  GetBuyerBreakResponseFromJSON,
  GetBuyerBreakResponseToJSON,
  GetBuyerCaseResponse,
  GetBuyerCaseResponseFromJSON,
  GetBuyerCaseResponseToJSON,
  GetBuyerCatalogListingMySizeResponse,
  GetBuyerCatalogListingMySizeResponseFromJSON,
  GetBuyerCatalogListingMySizeResponseToJSON,
  GetBuyerCatalogListingPriceResponse,
  GetBuyerCatalogListingPriceResponseFromJSON,
  GetBuyerCatalogListingPriceResponseToJSON,
  GetBuyerCatalogListingRentalResponse,
  GetBuyerCatalogListingRentalResponseFromJSON,
  GetBuyerCatalogListingRentalResponseToJSON,
  GetBuyerCheckoutUsdcResponse,
  GetBuyerCheckoutUsdcResponseFromJSON,
  GetBuyerCheckoutUsdcResponseToJSON,
  GetBuyerCollectionOfferResponse,
  GetBuyerCollectionOfferResponseFromJSON,
  GetBuyerCollectionOfferResponseToJSON,
  GetBuyerCollectionSetResponse,
  GetBuyerCollectionSetResponseFromJSON,
  GetBuyerCollectionSetResponseToJSON,
  GetBuyerCreationResponse,
  GetBuyerCreationResponseFromJSON,
  GetBuyerCreationResponseToJSON,
  GetBuyerCreatorResponse,
  GetBuyerCreatorResponseFromJSON,
  GetBuyerCreatorResponseToJSON,
  GetBuyerEventResponse,
  GetBuyerEventResponseFromJSON,
  GetBuyerEventResponseToJSON,
  GetBuyerFitVocabularyResponse,
  GetBuyerFitVocabularyResponseFromJSON,
  GetBuyerFitVocabularyResponseToJSON,
  GetBuyerGiftFinderOptionResponse,
  GetBuyerGiftFinderOptionResponseFromJSON,
  GetBuyerGiftFinderOptionResponseToJSON,
  GetBuyerGroupBuyShareLinkResponse,
  GetBuyerGroupBuyShareLinkResponseFromJSON,
  GetBuyerGroupBuyShareLinkResponseToJSON,
  GetBuyerHomePetResponse,
  GetBuyerHomePetResponseFromJSON,
  GetBuyerHomePetResponseToJSON,
  GetBuyerHomePlaceableResponse,
  GetBuyerHomePlaceableResponseFromJSON,
  GetBuyerHomePlaceableResponseToJSON,
  GetBuyerImpactResponse,
  GetBuyerImpactResponseFromJSON,
  GetBuyerImpactResponseToJSON,
  GetBuyerListingAudioSummaryResponse,
  GetBuyerListingAudioSummaryResponseFromJSON,
  GetBuyerListingAudioSummaryResponseToJSON,
  GetBuyerListingBoughtTogetherResponse,
  GetBuyerListingBoughtTogetherResponseFromJSON,
  GetBuyerListingBoughtTogetherResponseToJSON,
  GetBuyerListingBreakResponse,
  GetBuyerListingBreakResponseFromJSON,
  GetBuyerListingBreakResponseToJSON,
  GetBuyerListingCertResponse,
  GetBuyerListingCertResponseFromJSON,
  GetBuyerListingCertResponseToJSON,
  GetBuyerListingFitResponse,
  GetBuyerListingFitResponseFromJSON,
  GetBuyerListingFitResponseToJSON,
  GetBuyerListingGroupBuyResponse,
  GetBuyerListingGroupBuyResponseFromJSON,
  GetBuyerListingGroupBuyResponseToJSON,
  GetBuyerListingImpactResponse,
  GetBuyerListingImpactResponseFromJSON,
  GetBuyerListingImpactResponseToJSON,
  GetBuyerListingResaleValueResponse,
  GetBuyerListingResaleValueResponseFromJSON,
  GetBuyerListingResaleValueResponseToJSON,
  GetBuyerListingSubscribeOfferResponse,
  GetBuyerListingSubscribeOfferResponseFromJSON,
  GetBuyerListingSubscribeOfferResponseToJSON,
  GetBuyerListingTryOnResponse,
  GetBuyerListingTryOnResponseFromJSON,
  GetBuyerListingTryOnResponseToJSON,
  GetBuyerLiveStreamAuctionResponse,
  GetBuyerLiveStreamAuctionResponseFromJSON,
  GetBuyerLiveStreamAuctionResponseToJSON,
  GetBuyerLoyaltyRewardResponse,
  GetBuyerLoyaltyRewardResponseFromJSON,
  GetBuyerLoyaltyRewardResponseToJSON,
  GetBuyerMarketPurchaseOptionResponse,
  GetBuyerMarketPurchaseOptionResponseFromJSON,
  GetBuyerMarketPurchaseOptionResponseToJSON,
  GetBuyerOrderEligibilityResponse,
  GetBuyerOrderEligibilityResponseFromJSON,
  GetBuyerOrderEligibilityResponseToJSON,
  GetBuyerOrderExportResponse,
  GetBuyerOrderExportResponseFromJSON,
  GetBuyerOrderExportResponseToJSON,
  GetBuyerOrderPriceProtectionResponse,
  GetBuyerOrderPriceProtectionResponseFromJSON,
  GetBuyerOrderPriceProtectionResponseToJSON,
  GetBuyerPackFairnessResponse,
  GetBuyerPackFairnessResponseFromJSON,
  GetBuyerPackFairnessResponseToJSON,
  GetBuyerPackResponse,
  GetBuyerPackResponseFromJSON,
  GetBuyerPackResponseToJSON,
  GetBuyerPartyResponse,
  GetBuyerPartyResponseFromJSON,
  GetBuyerPartyResponseToJSON,
  GetBuyerPassportResponse,
  GetBuyerPassportResponseFromJSON,
  GetBuyerPassportResponseToJSON,
  GetBuyerPreferenceResponse,
  GetBuyerPreferenceResponseFromJSON,
  GetBuyerPreferenceResponseToJSON,
  GetBuyerPriceGuideResponse,
  GetBuyerPriceGuideResponseFromJSON,
  GetBuyerPriceGuideResponseToJSON,
  GetBuyerProfileResponse,
  GetBuyerProfileResponseFromJSON,
  GetBuyerProfileResponseToJSON,
  GetBuyerPurchaseDeliveryResponse,
  GetBuyerPurchaseDeliveryResponseFromJSON,
  GetBuyerPurchaseDeliveryResponseToJSON,
  GetBuyerPurchaseLiveMomentResponse,
  GetBuyerPurchaseLiveMomentResponseFromJSON,
  GetBuyerPurchaseLiveMomentResponseToJSON,
  GetBuyerPurchaseReturnResponse,
  GetBuyerPurchaseReturnResponseFromJSON,
  GetBuyerPurchaseReturnResponseToJSON,
  GetBuyerPurchaseStoryResponse,
  GetBuyerPurchaseStoryResponseFromJSON,
  GetBuyerPurchaseStoryResponseToJSON,
  GetBuyerRentalEligibilityResponse,
  GetBuyerRentalEligibilityResponseFromJSON,
  GetBuyerRentalEligibilityResponseToJSON,
  GetBuyerRentalResponse,
  GetBuyerRentalResponseFromJSON,
  GetBuyerRentalResponseToJSON,
  GetBuyerSellerClubResponse,
  GetBuyerSellerClubResponseFromJSON,
  GetBuyerSellerClubResponseToJSON,
  GetBuyerSellerLoyaltyResponse,
  GetBuyerSellerLoyaltyResponseFromJSON,
  GetBuyerSellerLoyaltyResponseToJSON,
  GetBuyerSellerTrustResponse,
  GetBuyerSellerTrustResponseFromJSON,
  GetBuyerSellerTrustResponseToJSON,
  GetBuyerTogetherResponse,
  GetBuyerTogetherResponseFromJSON,
  GetBuyerTogetherResponseToJSON,
  GetBuyerVaultMarketHistoryResponse,
  GetBuyerVaultMarketHistoryResponseFromJSON,
  GetBuyerVaultMarketHistoryResponseToJSON,
  GetBuyerVaultMarketIndexResponse,
  GetBuyerVaultMarketIndexResponseFromJSON,
  GetBuyerVaultMarketIndexResponseToJSON,
  GetBuyerVaultMarketInstantExitResponse,
  GetBuyerVaultMarketInstantExitResponseFromJSON,
  GetBuyerVaultMarketInstantExitResponseToJSON,
  GetBuyerVaultMarketOptionAnalyticResponse,
  GetBuyerVaultMarketOptionAnalyticResponseFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseToJSON,
  GetBuyerVaultMarketOptionChainResponse,
  GetBuyerVaultMarketOptionChainResponseFromJSON,
  GetBuyerVaultMarketOptionChainResponseToJSON,
  GetBuyerVaultMarketOptionIvResponse,
  GetBuyerVaultMarketOptionIvResponseFromJSON,
  GetBuyerVaultMarketOptionIvResponseToJSON,
  GetBuyerVaultMarketOptionPositionResponse,
  GetBuyerVaultMarketOptionPositionResponseFromJSON,
  GetBuyerVaultMarketOptionPositionResponseToJSON,
  GetBuyerVaultMarketOptionRiskResponse,
  GetBuyerVaultMarketOptionRiskResponseFromJSON,
  GetBuyerVaultMarketOptionRiskResponseToJSON,
  GetBuyerVaultMarketPredictionBoardResponse,
  GetBuyerVaultMarketPredictionBoardResponseFromJSON,
  GetBuyerVaultMarketPredictionBoardResponseToJSON,
  GetBuyerVaultMarketPredictionEventResponse,
  GetBuyerVaultMarketPredictionEventResponseFromJSON,
  GetBuyerVaultMarketPredictionEventResponseToJSON,
  GetBuyerVaultMarketPredictionLeaderboardResponse,
  GetBuyerVaultMarketPredictionLeaderboardResponseFromJSON,
  GetBuyerVaultMarketPredictionLeaderboardResponseToJSON,
  GetBuyerVaultMarketPredictionMarketHistoryResponse,
  GetBuyerVaultMarketPredictionMarketHistoryResponseFromJSON,
  GetBuyerVaultMarketPredictionMarketHistoryResponseToJSON,
  GetBuyerVaultMarketPredictionMarketResponse,
  GetBuyerVaultMarketPredictionMarketResponseFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseToJSON,
  GetBuyerVaultMarketShareBasketResponse,
  GetBuyerVaultMarketShareBasketResponseFromJSON,
  GetBuyerVaultMarketShareBasketResponseToJSON,
  GetBuyerVaultMarketShareResponse,
  GetBuyerVaultMarketShareResponseFromJSON,
  GetBuyerVaultMarketShareResponseToJSON,
  GetBuyerVaultMarketShareSeryHistoryResponse,
  GetBuyerVaultMarketShareSeryHistoryResponseFromJSON,
  GetBuyerVaultMarketShareSeryHistoryResponseToJSON,
  GetBuyerVaultMarketShareSeryPerkResponse,
  GetBuyerVaultMarketShareSeryPerkResponseFromJSON,
  GetBuyerVaultMarketShareSeryPerkResponseToJSON,
  GetBuyerVaultMarketShareSeryResponse,
  GetBuyerVaultMarketShareSeryResponseFromJSON,
  GetBuyerVaultMarketShareSeryResponseToJSON,
  GetBuyerVaultMarketWorthResponse,
  GetBuyerVaultMarketWorthResponseFromJSON,
  GetBuyerVaultMarketWorthResponseToJSON,
  GetBuyerWholesaleCartResponse,
  GetBuyerWholesaleCartResponseFromJSON,
  GetBuyerWholesaleCartResponseToJSON,
  GetBuyerWholesaleCatalogApplyResponse,
  GetBuyerWholesaleCatalogApplyResponseFromJSON,
  GetBuyerWholesaleCatalogApplyResponseToJSON,
  GetBuyerWholesaleDropResponse,
  GetBuyerWholesaleDropResponseFromJSON,
  GetBuyerWholesaleDropResponseToJSON,
  GetBuyerWholesaleInvoicePayQuoteResponse,
  GetBuyerWholesaleInvoicePayQuoteResponseFromJSON,
  GetBuyerWholesaleInvoicePayQuoteResponseToJSON,
  GetBuyerWholesaleReorderResponse,
  GetBuyerWholesaleReorderResponseFromJSON,
  GetBuyerWholesaleReorderResponseToJSON,
  ListBuyerActivityResponse,
  ListBuyerActivityResponseFromJSON,
  ListBuyerActivityResponseToJSON,
  ListBuyerAuctionBidsResponse,
  ListBuyerAuctionBidsResponseFromJSON,
  ListBuyerAuctionBidsResponseToJSON,
  ListBuyerAuctionsResponse,
  ListBuyerAuctionsResponseFromJSON,
  ListBuyerAuctionsResponseToJSON,
  ListBuyerBoardsResponse,
  ListBuyerBoardsResponseFromJSON,
  ListBuyerBoardsResponseToJSON,
  ListBuyerCartResponse,
  ListBuyerCartResponseFromJSON,
  ListBuyerCartResponseToJSON,
  ListBuyerCasesResponse,
  ListBuyerCasesResponseFromJSON,
  ListBuyerCasesResponseToJSON,
  ListBuyerCashbackResponse,
  ListBuyerCashbackResponseFromJSON,
  ListBuyerCashbackResponseToJSON,
  ListBuyerCatalogListingVideosResponse,
  ListBuyerCatalogListingVideosResponseFromJSON,
  ListBuyerCatalogListingVideosResponseToJSON,
  ListBuyerClubsResponse,
  ListBuyerClubsResponseFromJSON,
  ListBuyerClubsResponseToJSON,
  ListBuyerCreationReviewableResponse,
  ListBuyerCreationReviewableResponseFromJSON,
  ListBuyerCreationReviewableResponseToJSON,
  ListBuyerEventsResponse,
  ListBuyerEventsResponseFromJSON,
  ListBuyerEventsResponseToJSON,
  ListBuyerFeedbackPendingResponse,
  ListBuyerFeedbackPendingResponseFromJSON,
  ListBuyerFeedbackPendingResponseToJSON,
  ListBuyerFeedbackResponse,
  ListBuyerFeedbackResponseFromJSON,
  ListBuyerFeedbackResponseToJSON,
  ListBuyerFollowingSellersResponse,
  ListBuyerFollowingSellersResponseFromJSON,
  ListBuyerFollowingSellersResponseToJSON,
  ListBuyerGiftCardCreditResponse,
  ListBuyerGiftCardCreditResponseFromJSON,
  ListBuyerGiftCardCreditResponseToJSON,
  ListBuyerGiftCardsResponse,
  ListBuyerGiftCardsResponseFromJSON,
  ListBuyerGiftCardsResponseToJSON,
  ListBuyerGiftFinderResponse,
  ListBuyerGiftFinderResponseFromJSON,
  ListBuyerGiftFinderResponseToJSON,
  ListBuyerGiftSentResponse,
  ListBuyerGiftSentResponseFromJSON,
  ListBuyerGiftSentResponseToJSON,
  ListBuyerHomeBuildersResponse,
  ListBuyerHomeBuildersResponseFromJSON,
  ListBuyerHomeBuildersResponseToJSON,
  ListBuyerHomeBuildingResponse,
  ListBuyerHomeBuildingResponseFromJSON,
  ListBuyerHomeBuildingResponseToJSON,
  ListBuyerHotspotsResponse,
  ListBuyerHotspotsResponseFromJSON,
  ListBuyerHotspotsResponseToJSON,
  ListBuyerHuntsResponse,
  ListBuyerHuntsResponseFromJSON,
  ListBuyerHuntsResponseToJSON,
  ListBuyerLayawaysResponse,
  ListBuyerLayawaysResponseFromJSON,
  ListBuyerLayawaysResponseToJSON,
  ListBuyerListingQuickQuestionsResponse,
  ListBuyerListingQuickQuestionsResponseFromJSON,
  ListBuyerListingQuickQuestionsResponseToJSON,
  ListBuyerListingSellerReviewsResponse,
  ListBuyerListingSellerReviewsResponseFromJSON,
  ListBuyerListingSellerReviewsResponseToJSON,
  ListBuyerLiveShipmentsResponse,
  ListBuyerLiveShipmentsResponseFromJSON,
  ListBuyerLiveShipmentsResponseToJSON,
  ListBuyerLiveStreamLineupResponse,
  ListBuyerLiveStreamLineupResponseFromJSON,
  ListBuyerLiveStreamLineupResponseToJSON,
  ListBuyerLoyaltyPointsResponse,
  ListBuyerLoyaltyPointsResponseFromJSON,
  ListBuyerLoyaltyPointsResponseToJSON,
  ListBuyerLoyaltyResponse,
  ListBuyerLoyaltyResponseFromJSON,
  ListBuyerLoyaltyResponseToJSON,
  ListBuyerOffersResponse,
  ListBuyerOffersResponseFromJSON,
  ListBuyerOffersResponseToJSON,
  ListBuyerOrdersResponse,
  ListBuyerOrdersResponseFromJSON,
  ListBuyerOrdersResponseToJSON,
  ListBuyerPackOpeningsResponse,
  ListBuyerPackOpeningsResponseFromJSON,
  ListBuyerPackOpeningsResponseToJSON,
  ListBuyerPacksResponse,
  ListBuyerPacksResponseFromJSON,
  ListBuyerPacksResponseToJSON,
  ListBuyerPartiesResponse,
  ListBuyerPartiesResponseFromJSON,
  ListBuyerPartiesResponseToJSON,
  ListBuyerPaymentMethodsResponse,
  ListBuyerPaymentMethodsResponseFromJSON,
  ListBuyerPaymentMethodsResponseToJSON,
  ListBuyerProtectionPlansResponse,
  ListBuyerProtectionPlansResponseFromJSON,
  ListBuyerProtectionPlansResponseToJSON,
  ListBuyerRegistriesResponse,
  ListBuyerRegistriesResponseFromJSON,
  ListBuyerRegistriesResponseToJSON,
  ListBuyerRegistryGiftsResponse,
  ListBuyerRegistryGiftsResponseFromJSON,
  ListBuyerRegistryGiftsResponseToJSON,
  ListBuyerRegistrySearchResponse,
  ListBuyerRegistrySearchResponseFromJSON,
  ListBuyerRegistrySearchResponseToJSON,
  ListBuyerRentalsResponse,
  ListBuyerRentalsResponseFromJSON,
  ListBuyerRentalsResponseToJSON,
  ListBuyerSizeMemoryPromptsResponse,
  ListBuyerSizeMemoryPromptsResponseFromJSON,
  ListBuyerSizeMemoryPromptsResponseToJSON,
  ListBuyerSizeMemorySizesResponse,
  ListBuyerSizeMemorySizesResponseFromJSON,
  ListBuyerSizeMemorySizesResponseToJSON,
  ListBuyerStoreCreditResponse,
  ListBuyerStoreCreditResponseFromJSON,
  ListBuyerStoreCreditResponseToJSON,
  ListBuyerStoreListingsResponse,
  ListBuyerStoreListingsResponseFromJSON,
  ListBuyerStoreListingsResponseToJSON,
  ListBuyerSubscriptionsResponse,
  ListBuyerSubscriptionsResponseFromJSON,
  ListBuyerSubscriptionsResponseToJSON,
  ListBuyerTogetherResponse,
  ListBuyerTogetherResponseFromJSON,
  ListBuyerTogetherResponseToJSON,
  ListBuyerTotalRequestsResponse,
  ListBuyerTotalRequestsResponseFromJSON,
  ListBuyerTotalRequestsResponseToJSON,
  ListBuyerTryOnsResponse,
  ListBuyerTryOnsResponseFromJSON,
  ListBuyerTryOnsResponseToJSON,
  ListBuyerVaultMarketHoldingsResponse,
  ListBuyerVaultMarketHoldingsResponseFromJSON,
  ListBuyerVaultMarketHoldingsResponseToJSON,
  ListBuyerVaultMarketIndexesResponse,
  ListBuyerVaultMarketIndexesResponseFromJSON,
  ListBuyerVaultMarketIndexesResponseToJSON,
  ListBuyerVaultMarketInstantExitResponse,
  ListBuyerVaultMarketInstantExitResponseFromJSON,
  ListBuyerVaultMarketInstantExitResponseToJSON,
  ListBuyerVaultMarketOptionCombosResponse,
  ListBuyerVaultMarketOptionCombosResponseFromJSON,
  ListBuyerVaultMarketOptionCombosResponseToJSON,
  ListBuyerVaultMarketOptionNoticesResponse,
  ListBuyerVaultMarketOptionNoticesResponseFromJSON,
  ListBuyerVaultMarketOptionNoticesResponseToJSON,
  ListBuyerVaultMarketOptionSeriesResponse,
  ListBuyerVaultMarketOptionSeriesResponseFromJSON,
  ListBuyerVaultMarketOptionSeriesResponseToJSON,
  ListBuyerVaultMarketOptionStrategiesResponse,
  ListBuyerVaultMarketOptionStrategiesResponseFromJSON,
  ListBuyerVaultMarketOptionStrategiesResponseToJSON,
  ListBuyerVaultMarketPredictionCommentsResponse,
  ListBuyerVaultMarketPredictionCommentsResponseFromJSON,
  ListBuyerVaultMarketPredictionCommentsResponseToJSON,
  ListBuyerVaultMarketPredictionMarketsResponse,
  ListBuyerVaultMarketPredictionMarketsResponseFromJSON,
  ListBuyerVaultMarketPredictionMarketsResponseToJSON,
  ListBuyerVaultMarketPredictionPositionsResponse,
  ListBuyerVaultMarketPredictionPositionsResponseFromJSON,
  ListBuyerVaultMarketPredictionPositionsResponseToJSON,
  ListBuyerVaultMarketShareAutoInvestResponse,
  ListBuyerVaultMarketShareAutoInvestResponseFromJSON,
  ListBuyerVaultMarketShareAutoInvestResponseToJSON,
  ListBuyerVaultMarketShareBasketsResponse,
  ListBuyerVaultMarketShareBasketsResponseFromJSON,
  ListBuyerVaultMarketShareBasketsResponseToJSON,
  ListBuyerVaultMarketShareDropsResponse,
  ListBuyerVaultMarketShareDropsResponseFromJSON,
  ListBuyerVaultMarketShareDropsResponseToJSON,
  ListBuyerVaultMarketShareGiftsResponse,
  ListBuyerVaultMarketShareGiftsResponseFromJSON,
  ListBuyerVaultMarketShareGiftsResponseToJSON,
  ListBuyerVaultMarketShareSeriesResponse,
  ListBuyerVaultMarketShareSeriesResponseFromJSON,
  ListBuyerVaultMarketShareSeriesResponseToJSON,
  ListBuyerVaultMarketWatchlistResponse,
  ListBuyerVaultMarketWatchlistResponseFromJSON,
  ListBuyerVaultMarketWatchlistResponseToJSON,
  ListBuyerVaultResponse,
  ListBuyerVaultResponseFromJSON,
  ListBuyerVaultResponseToJSON,
  ListBuyerVideoRequestsResponse,
  ListBuyerVideoRequestsResponseFromJSON,
  ListBuyerVideoRequestsResponseToJSON,
  ListBuyerWalletPerksResponse,
  ListBuyerWalletPerksResponseFromJSON,
  ListBuyerWalletPerksResponseToJSON,
  ListBuyerWholesaleDropsResponse,
  ListBuyerWholesaleDropsResponseFromJSON,
  ListBuyerWholesaleDropsResponseToJSON,
  ListBuyerWholesalePrebooksResponse,
  ListBuyerWholesalePrebooksResponseFromJSON,
  ListBuyerWholesalePrebooksResponseToJSON,
  ListBuyerWishlistItemsResponse,
  ListBuyerWishlistItemsResponseFromJSON,
  ListBuyerWishlistItemsResponseToJSON,
  ListBuyerWishlistMembersResponse,
  ListBuyerWishlistMembersResponseFromJSON,
  ListBuyerWishlistMembersResponseToJSON,
  ListBuyerWishlistsResponse,
  ListBuyerWishlistsResponseFromJSON,
  ListBuyerWishlistsResponseToJSON,
  UpdateBuyerBoardLayoutRequest,
  UpdateBuyerBoardLayoutRequestFromJSON,
  UpdateBuyerBoardLayoutRequestToJSON,
  UpdateBuyerBoardRequest,
  UpdateBuyerBoardRequestFromJSON,
  UpdateBuyerBoardRequestToJSON,
  UpdateBuyerCollectionSetLeaderboardRequest,
  UpdateBuyerCollectionSetLeaderboardRequestFromJSON,
  UpdateBuyerCollectionSetLeaderboardRequestToJSON,
  UpdateBuyerCollectionSetLeaderboardResponse,
  UpdateBuyerCollectionSetLeaderboardResponseFromJSON,
  UpdateBuyerCollectionSetLeaderboardResponseToJSON,
  UpdateBuyerCreationReviewRequest,
  UpdateBuyerCreationReviewRequestFromJSON,
  UpdateBuyerCreationReviewRequestToJSON,
  UpdateBuyerCreationReviewResponse,
  UpdateBuyerCreationReviewResponseFromJSON,
  UpdateBuyerCreationReviewResponseToJSON,
  UpdateBuyerFeedbackRequest,
  UpdateBuyerFeedbackRequestFromJSON,
  UpdateBuyerFeedbackRequestToJSON,
  UpdateBuyerHomeBuilderRequest,
  UpdateBuyerHomeBuilderRequestFromJSON,
  UpdateBuyerHomeBuilderRequestToJSON,
  UpdateBuyerHomeLayoutRequest,
  UpdateBuyerHomeLayoutRequestFromJSON,
  UpdateBuyerHomeLayoutRequestToJSON,
  UpdateBuyerHomePetActiveRequest,
  UpdateBuyerHomePetActiveRequestFromJSON,
  UpdateBuyerHomePetActiveRequestToJSON,
  UpdateBuyerHomePetActiveResponse,
  UpdateBuyerHomePetActiveResponseFromJSON,
  UpdateBuyerHomePetActiveResponseToJSON,
  UpdateBuyerHomeRequest,
  UpdateBuyerHomeRequestFromJSON,
  UpdateBuyerHomeRequestToJSON,
  UpdateBuyerPaymentMethodDefaultResponse,
  UpdateBuyerPaymentMethodDefaultResponseFromJSON,
  UpdateBuyerPaymentMethodDefaultResponseToJSON,
  UpdateBuyerRegistryItemRequest,
  UpdateBuyerRegistryItemRequestFromJSON,
  UpdateBuyerRegistryItemRequestToJSON,
  UpdateBuyerRegistryItemResponse,
  UpdateBuyerRegistryItemResponseFromJSON,
  UpdateBuyerRegistryItemResponseToJSON,
  UpdateBuyerWholesaleCartPoResponse,
  UpdateBuyerWholesaleCartPoResponseFromJSON,
  UpdateBuyerWholesaleCartPoResponseToJSON,
  UpdateBuyerWishlistRequest,
  UpdateBuyerWishlistRequestFromJSON,
  UpdateBuyerWishlistRequestToJSON,
  UpdateBuyerWishlistResponse,
  UpdateBuyerWishlistResponseFromJSON,
  UpdateBuyerWishlistResponseToJSON,
} from '../models/index.ts';

export interface CreateBuyerActivityOperationRequest {
  createBuyerActivityRequest: CreateBuyerActivityRequest;
}

export interface CreateBuyerAuctionBidOperationRequest {
  slug: string;
  createBuyerAuctionBidRequest: CreateBuyerAuctionBidRequest;
}

export interface CreateBuyerAuctionPayRequest {
  slug: string;
}

export interface CreateBuyerAuctionRetractOperationRequest {
  slug: string;
  createBuyerAuctionRetractRequest: CreateBuyerAuctionRetractRequest;
}

export interface CreateBuyerBoardOperationRequest {
  createBuyerBoardRequest: CreateBuyerBoardRequest;
}

export interface CreateBuyerBoardItemOperationRequest {
  id: string;
  createBuyerBoardItemRequest: CreateBuyerBoardItemRequest;
}

export interface CreateBuyerBreakSpotHoldRequest {
  id: string;
  spotId: string;
}

export interface CreateBuyerBuybackRequestRequest {
  id: string;
}

export interface CreateBuyerCartItemOperationRequest {
  createBuyerCartItemRequest: CreateBuyerCartItemRequest;
}

export interface CreateBuyerCartItemSaveForLaterRequest {
  id: string;
}

export interface CreateBuyerCartOptimizerOperationRequest {
  createBuyerCartOptimizerRequest: CreateBuyerCartOptimizerRequest;
}

export interface CreateBuyerCartQuoteOperationRequest {
  createBuyerCartQuoteRequest?: CreateBuyerCartQuoteRequest;
}

export interface CreateBuyerCartSavedMoveToCartRequest {
  id: string;
}

export interface CreateBuyerCaseCounterOperationRequest {
  id: string;
  createBuyerCaseCounterRequest: CreateBuyerCaseCounterRequest;
}

export interface CreateBuyerCaseEscalateRequest {
  id: string;
}

export interface CreateBuyerCaseMessageOperationRequest {
  id: string;
  createBuyerCaseMessageRequest: CreateBuyerCaseMessageRequest;
}

export interface CreateBuyerCaseRespondOperationRequest {
  id: string;
  createBuyerCaseRespondRequest: CreateBuyerCaseRespondRequest;
}

export interface CreateBuyerCaseWithdrawRequest {
  id: string;
}

export interface CreateBuyerCatalogListingRentalOperationRequest {
  slug: string;
  createBuyerCatalogListingRentalRequest: CreateBuyerCatalogListingRentalRequest;
}

export interface CreateBuyerCatalogListingRentalQuoteRequest {
  slug: string;
  createBuyerCatalogListingRentalRequest: CreateBuyerCatalogListingRentalRequest;
}

export interface CreateBuyerCatalogListingVideoRequestOperationRequest {
  slug: string;
  createBuyerCatalogListingVideoRequestRequest?: CreateBuyerCatalogListingVideoRequestRequest;
}

export interface CreateBuyerCompanyApprovalDecideRequest {
  id: string;
}

export interface CreateBuyerConversationInviteRequest {
  id: string;
}

export interface CreateBuyerConversationJoinRequest {
  token: string;
}

export interface CreateBuyerEventRsvpOperationRequest {
  slug: string;
  createBuyerEventRsvpRequest?: CreateBuyerEventRsvpRequest;
}

export interface CreateBuyerFeedbackOperationRequest {
  createBuyerFeedbackRequest: CreateBuyerFeedbackRequest;
}

export interface CreateBuyerFollowingSellerSeenOperationRequest {
  createBuyerFollowingSellerSeenRequest: CreateBuyerFollowingSellerSeenRequest;
}

export interface CreateBuyerGiftCardOperationRequest {
  createBuyerGiftCardRequest: CreateBuyerGiftCardRequest;
}

export interface CreateBuyerGiftCardRedeemOperationRequest {
  createBuyerGiftCardRedeemRequest: CreateBuyerGiftCardRedeemRequest;
}

export interface CreateBuyerGroupBuyJoinRequest {
  id: string;
}

export interface CreateBuyerGroupBuyLeaveRequest {
  id: string;
}

export interface CreateBuyerInstantOfferAcceptRequest {
  id: string;
}

export interface CreateBuyerLayawayCancelRequest {
  id: string;
}

export interface CreateBuyerLayawayPayOperationRequest {
  id: string;
  createBuyerLayawayPayRequest?: CreateBuyerLayawayPayRequest;
}

export interface CreateBuyerListingAudioSummaryRequest {
  slug: string;
}

export interface CreateBuyerListingSplitRequest {
  slug: string;
}

export interface CreateBuyerListingSubscribeRequest {
  slug: string;
}

export interface CreateBuyerListingTryOnOperationRequest {
  slug: string;
  createBuyerListingTryOnRequest: CreateBuyerListingTryOnRequest;
}

export interface CreateBuyerLoyaltyRewardRedeemRequest {
  clubId: string;
  rewardId: string;
}

export interface CreateBuyerOfferOperationRequest {
  createBuyerOfferRequest: CreateBuyerOfferRequest;
}

export interface CreateBuyerOfferRespondOperationRequest {
  id: string;
  createBuyerOfferRespondRequest: CreateBuyerOfferRespondRequest;
}

export interface CreateBuyerOrderCancelRequest {
  id: string;
}

export interface CreateBuyerOrderInrOperationRequest {
  id: string;
  createBuyerOrderInrRequest: CreateBuyerOrderInrRequest;
}

export interface CreateBuyerOrderReceivedRequest {
  id: string;
}

export interface CreateBuyerOrderTipRequest {
  id: string;
}

export interface CreateBuyerPackFairnessRotateOperationRequest {
  createBuyerPackFairnessRotateRequest?: CreateBuyerPackFairnessRotateRequest;
}

export interface CreateBuyerPackOpenOperationRequest {
  slug: string;
  createBuyerPackOpenRequest: CreateBuyerPackOpenRequest;
}

export interface CreateBuyerPackOpeningSellBackRequest {
  id: string;
}

export interface CreateBuyerPassportClaimOperationRequest {
  code: string;
  createBuyerPassportClaimRequest?: CreateBuyerPassportClaimRequest;
}

export interface CreateBuyerProtectionPlanCancelRequest {
  id: string;
}

export interface CreateBuyerPurchaseFitOperationRequest {
  id: string;
  createBuyerPurchaseFitRequest: CreateBuyerPurchaseFitRequest;
}

export interface CreateBuyerPurchaseReturnRequest {
  id: string;
}

export interface CreateBuyerRegistryOperationRequest {
  createBuyerRegistryRequest?: CreateBuyerRegistryRequest;
}

export interface CreateBuyerRegistryGiftThankedOperationRequest {
  id: string;
  giftId: string;
  createBuyerRegistryGiftThankedRequest: CreateBuyerRegistryGiftThankedRequest;
}

export interface CreateBuyerRentalArrivalPhotoOperationRequest {
  id: string;
  createBuyerRentalArrivalPhotoRequest: CreateBuyerRentalArrivalPhotoRequest;
}

export interface CreateBuyerRentalBuyoutRequest {
  id: string;
}

export interface CreateBuyerRentalCancelRequest {
  id: string;
}

export interface CreateBuyerRentalClaimResponseOperationRequest {
  id: string;
  createBuyerRentalClaimResponseRequest: CreateBuyerRentalClaimResponseRequest;
}

export interface CreateBuyerRentalDeliveredRequest {
  id: string;
}

export interface CreateBuyerRentalExtensionOperationRequest {
  id: string;
  createBuyerRentalExtensionRequest: CreateBuyerRentalExtensionRequest;
}

export interface CreateBuyerRentalExtensionPayRequest {
  id: string;
  extensionId: string;
}

export interface CreateBuyerRentalReturnShippedOperationRequest {
  id: string;
  createBuyerRentalReturnShippedRequest?: CreateBuyerRentalReturnShippedRequest;
}

export interface CreateBuyerReturnCancelRequest {
  id: string;
}

export interface CreateBuyerReturnTrackingRequest {
  id: string;
}

export interface CreateBuyerSellerClubJoinRequest {
  sellerUserId: string;
}

export interface CreateBuyerSellerLoyaltyJoinRequest {
  sellerUserId: string;
}

export interface CreateBuyerSellerReportOperationRequest {
  username: string;
  createBuyerSellerReportRequest: CreateBuyerSellerReportRequest;
}

export interface CreateBuyerSplitCancelRequest {
  id: string;
}

export interface CreateBuyerStoreReportRequest {
  slug: string;
  createBuyerSellerReportRequest: CreateBuyerSellerReportRequest;
}

export interface CreateBuyerTogetherItemRequest {
  code: string;
}

export interface CreateBuyerTogetherItemVoteRequest {
  code: string;
  id: string;
}

export interface CreateBuyerTogetherJoinRequest {
  code: string;
}

export interface CreateBuyerTogetherLeaveRequest {
  code: string;
}

export interface CreateBuyerTogetherMessageRequest {
  code: string;
}

export interface CreateBuyerTotalRequestOperationRequest {
  createBuyerTotalRequestRequest: CreateBuyerTotalRequestRequest;
}

export interface CreateBuyerVaultListOperationRequest {
  id: string;
  createBuyerVaultListRequest: CreateBuyerVaultListRequest;
}

export interface CreateBuyerVaultUnlistRequest {
  id: string;
}

export interface CreateBuyerVaultWithdrawOperationRequest {
  id: string;
  createBuyerVaultWithdrawRequest?: CreateBuyerVaultWithdrawRequest;
}

export interface CreateBuyerWholesaleCatalogApplyRequest {
  storeSlug: string;
  catalogSlug: string;
}

export interface CreateBuyerWholesaleInvoicePayLinkRequest {
  id: string;
}

export interface CreateBuyerWholesaleQuoteAcceptRequest {
  id: string;
}

export interface CreateBuyerWholesaleQuoteWithdrawRequest {
  id: string;
}

export interface CreateBuyerWishlistOperationRequest {
  createBuyerWishlistRequest: CreateBuyerWishlistRequest;
}

export interface CreateBuyerWishlistInviteRequest {
  id: string;
}

export interface CreateBuyerWishlistItemOperationRequest {
  id: string;
  createBuyerWishlistItemRequest: CreateBuyerWishlistItemRequest;
}

export interface CreateBuyerWishlistJoinRequest {
  token: string;
}

export interface CreateBuyerWishlistShareOperationRequest {
  id: string;
  createBuyerWishlistShareRequest: CreateBuyerWishlistShareRequest;
}

export interface DeleteBuyerBoardRequest {
  id: string;
}

export interface DeleteBuyerBoardItemRequest {
  id: string;
  platformListingId: string;
}

export interface DeleteBuyerBreakSpotHoldRequest {
  id: string;
  spotId: string;
}

export interface DeleteBuyerCartItemRequest {
  id: string;
}

export interface DeleteBuyerCartSavedRequest {
  id: string;
}

export interface DeleteBuyerCompanyMemberRequest {
  id: string;
}

export interface DeleteBuyerConversationGuestRequest {
  id: string;
  userId: string;
}

export interface DeleteBuyerCreationReviewRequest {
  format: DeleteBuyerCreationReviewFormatEnum;
  id: string;
}

export interface DeleteBuyerEventRsvpRequest {
  slug: string;
}

export interface DeleteBuyerFitRefRequest {
  id: string;
}

export interface DeleteBuyerHomeGuestbookRequest {
  id: string;
}

export interface DeleteBuyerMarketBidRequest {
  id: string;
}

export interface DeleteBuyerMarketWatchRequest {
  id: string;
}

export interface DeleteBuyerOfferRequest {
  id: string;
}

export interface DeleteBuyerRecentlyViewedRequest {
  slug: string;
}

export interface DeleteBuyerRegistryRequest {
  id: string;
}

export interface DeleteBuyerSellerClubJoinRequest {
  sellerUserId: string;
}

export interface DeleteBuyerSellerLoyaltyJoinRequest {
  sellerUserId: string;
}

export interface DeleteBuyerTogetherItemRequest {
  code: string;
  id: string;
}

export interface DeleteBuyerTotalRequestRequest {
  id: string;
}

export interface DeleteBuyerTryOnRequest {
  id: string;
}

export interface DeleteBuyerWholesaleOrderSheetRequest {
  id: string;
}

export interface DeleteBuyerWishlistRequest {
  id: string;
}

export interface DeleteBuyerWishlistItemRequest {
  id: string;
  slug: string;
}

export interface DeleteBuyerWishlistMemberRequest {
  id: string;
  userId: string;
}

export interface GetBuyerAuctionMeRequest {
  slug: string;
}

export interface GetBuyerBoardRequest {
  id: string;
}

export interface GetBuyerBoardSharedRequest {
  token: string;
}

export interface GetBuyerBreakRequest {
  id: string;
}

export interface GetBuyerCaseRequest {
  id: string;
}

export interface GetBuyerCatalogListingMySizeRequest {
  slug: string;
}

export interface GetBuyerCatalogListingPriceRequest {
  slug: string;
}

export interface GetBuyerCatalogListingRentalRequest {
  slug: string;
}

export interface GetBuyerCollectionOfferRequest {
  id: string;
}

export interface GetBuyerCollectionSetRequest {
  category: string;
  brand: string;
  model: string;
}

export interface GetBuyerCreationRequest {
  format: GetBuyerCreationFormatEnum;
  id: string;
}

export interface GetBuyerCreatorRequest {
  handle: string;
}

export interface GetBuyerEventRequest {
  slug: string;
}

export interface GetBuyerGroupBuyShareLinkRequest {
  id: string;
}

export interface GetBuyerLayawayRequest {
  id: string;
}

export interface GetBuyerListingAudioSummaryRequest {
  slug: string;
}

export interface GetBuyerListingBoughtTogetherRequest {
  slug: string;
}

export interface GetBuyerListingBreakRequest {
  slug: string;
}

export interface GetBuyerListingCertRequest {
  slug: string;
}

export interface GetBuyerListingFitRequest {
  slug: string;
}

export interface GetBuyerListingGroupBuyRequest {
  slug: string;
}

export interface GetBuyerListingImpactRequest {
  slug: string;
}

export interface GetBuyerListingResaleValueRequest {
  slug: string;
}

export interface GetBuyerListingSubscribeOfferRequest {
  slug: string;
}

export interface GetBuyerListingTryOnRequest {
  slug: string;
}

export interface GetBuyerLiveStreamAuctionRequest {
  id: string;
}

export interface GetBuyerLoyaltyRewardRequest {
  clubId: string;
}

export interface GetBuyerMarketPurchaseOptionRequest {
  variantId: string;
  condition?: GetBuyerMarketPurchaseOptionConditionEnum;
}

export interface GetBuyerOrderEligibilityRequest {
  id: string;
}

export interface GetBuyerOrderExportRequest {
  from?: string;
  to?: string;
}

export interface GetBuyerOrderPriceProtectionRequest {
  id: string;
}

export interface GetBuyerPackRequest {
  slug: string;
}

export interface GetBuyerPartyRequest {
  slug: string;
}

export interface GetBuyerPassportRequest {
  code: string;
  uid?: string;
}

export interface GetBuyerPurchaseDeliveryRequest {
  id: string;
}

export interface GetBuyerPurchaseLiveMomentRequest {
  id: string;
}

export interface GetBuyerPurchaseReturnRequest {
  id: string;
}

export interface GetBuyerPurchaseStoryRequest {
  id: string;
}

export interface GetBuyerRegistryRequest {
  id: string;
}

export interface GetBuyerRegistryByTokenRequest {
  token: string;
}

export interface GetBuyerRentalRequest {
  id: string;
}

export interface GetBuyerSellerClubRequest {
  sellerUserId: string;
}

export interface GetBuyerSellerLoyaltyRequest {
  sellerUserId: string;
}

export interface GetBuyerSellerTrustRequest {
  username: string;
}

export interface GetBuyerTogetherRequest {
  code: string;
}

export interface GetBuyerVaultMarketIndexRequest {
  slug: string;
}

export interface GetBuyerVaultMarketInstantExitRequest {
  id: string;
}

export interface GetBuyerVaultMarketOptionAnalyticRequest {
  underlying: string;
}

export interface GetBuyerVaultMarketOptionChainRequest {
  underlying: string;
}

export interface GetBuyerVaultMarketOptionIvRequest {
  underlying: string;
}

export interface GetBuyerVaultMarketPredictionEventRequest {
  id: string;
}

export interface GetBuyerVaultMarketPredictionMarketRequest {
  id: string;
}

export interface GetBuyerVaultMarketPredictionMarketHistoryRequest {
  id: string;
}

export interface GetBuyerVaultMarketShareBasketRequest {
  id: string;
}

export interface GetBuyerVaultMarketShareSeryRequest {
  id: string;
}

export interface GetBuyerVaultMarketShareSeryHistoryRequest {
  id: string;
}

export interface GetBuyerVaultMarketShareSeryPerkRequest {
  id: string;
}

export interface GetBuyerWholesaleCatalogApplyRequest {
  storeSlug: string;
  catalogSlug: string;
}

export interface GetBuyerWholesaleDropRequest {
  id: string;
}

export interface GetBuyerWholesaleInvoicePayQuoteRequest {
  id: string;
}

export interface GetBuyerWholesaleOrderSheetRequest {
  id: string;
}

export interface GetBuyerWholesaleQuoteRequest {
  id: string;
}

export interface GetBuyerWholesaleReorderRequest {
  id: string;
}

export interface ListBuyerAuctionBidsRequest {
  slug: string;
}

export interface ListBuyerAuctionsRequest {
  tab?: ListBuyerAuctionsTabEnum;
}

export interface ListBuyerCasesRequest {
  status?: ListBuyerCasesStatusEnum;
}

export interface ListBuyerCashbackRequest {
  status?: ListBuyerCashbackStatusEnum;
  page?: number;
  limit?: number;
}

export interface ListBuyerCatalogListingVideosRequest {
  slug: string;
}

export interface ListBuyerConversationGuestsRequest {
  id: string;
}

export interface ListBuyerCreationReviewableRequest {
  purchaseRef?: string;
}

export interface ListBuyerHotspotsRequest {
  targetType: ListBuyerHotspotsTargetTypeEnum;
  targetId: string;
}

export interface ListBuyerListingQuickQuestionsRequest {
  slug: string;
}

export interface ListBuyerListingSellerReviewsRequest {
  slug: string;
}

export interface ListBuyerLiveStreamLineupRequest {
  id: string;
}

export interface ListBuyerLoyaltyPointsRequest {
  clubId: string;
}

export interface ListBuyerOffersRequest {
  awaitingBuyer?: ListBuyerOffersAwaitingBuyerEnum;
}

export interface ListBuyerOrdersRequest {
  page?: number;
  limit?: number;
}

export interface ListBuyerPartyListingsRequest {
  slug: string;
}

export interface ListBuyerRegistryGiftsRequest {
  id: string;
}

export interface ListBuyerRegistrySearchRequest {
  q?: string;
}

export interface ListBuyerStoreListingsRequest {
  slug: string;
  tag?: string;
  category?: string;
  sub?: string;
  q?: string;
  sort?: ListBuyerStoreListingsSortEnum;
  f?: string;
  limit?: number;
  offset?: number;
}

export interface ListBuyerWishlistItemsRequest {
  id: string;
}

export interface ListBuyerWishlistMembersRequest {
  id: string;
}

export interface UpdateBuyerBoardOperationRequest {
  id: string;
  updateBuyerBoardRequest: UpdateBuyerBoardRequest;
}

export interface UpdateBuyerBoardLayoutOperationRequest {
  id: string;
  updateBuyerBoardLayoutRequest: UpdateBuyerBoardLayoutRequest;
}

export interface UpdateBuyerCollectionSetLeaderboardOperationRequest {
  updateBuyerCollectionSetLeaderboardRequest: UpdateBuyerCollectionSetLeaderboardRequest;
}

export interface UpdateBuyerCompanyMemberRequest {
  id: string;
}

export interface UpdateBuyerCreationReviewOperationRequest {
  format: UpdateBuyerCreationReviewFormatEnum;
  id: string;
  updateBuyerCreationReviewRequest: UpdateBuyerCreationReviewRequest;
}

export interface UpdateBuyerFeedbackOperationRequest {
  id: string;
  updateBuyerFeedbackRequest: UpdateBuyerFeedbackRequest;
}

export interface UpdateBuyerHomeOperationRequest {
  updateBuyerHomeRequest?: UpdateBuyerHomeRequest;
}

export interface UpdateBuyerHomeBuilderOperationRequest {
  updateBuyerHomeBuilderRequest?: UpdateBuyerHomeBuilderRequest;
}

export interface UpdateBuyerHomeLayoutOperationRequest {
  updateBuyerHomeLayoutRequest?: UpdateBuyerHomeLayoutRequest;
}

export interface UpdateBuyerHomePetActiveOperationRequest {
  updateBuyerHomePetActiveRequest?: UpdateBuyerHomePetActiveRequest;
}

export interface UpdateBuyerHuntRequest {
  id: string;
}

export interface UpdateBuyerPaymentMethodDefaultRequest {
  id: string;
}

export interface UpdateBuyerPurchaseStoryRequest {
  id: string;
}

export interface UpdateBuyerRegistryRequest {
  id: string;
  createBuyerRegistryRequest?: CreateBuyerRegistryRequest;
}

export interface UpdateBuyerRegistryItemOperationRequest {
  id: string;
  platformListingId: string;
  updateBuyerRegistryItemRequest: UpdateBuyerRegistryItemRequest;
}

export interface UpdateBuyerSubscriptionRequest {
  id: string;
}

export interface UpdateBuyerWholesaleOrderSheetRequest {
  id: string;
}

export interface UpdateBuyerWishlistOperationRequest {
  id: string;
  updateBuyerWishlistRequest: UpdateBuyerWishlistRequest;
}

export class BuyerApi extends runtime.BaseAPI {

  /**
   * Records the look and returns whether Crossly has the item and at what price. Send an identifier and a store DOMAIN — a full URL is refused. Nothing about the page itself is stored.
   * Report an item your user is looking at, and get our answer.
   */
  async createBuyerActivityRaw(requestParameters: CreateBuyerActivityOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerActivityResponse>> {
    if (requestParameters.createBuyerActivityRequest === null || requestParameters.createBuyerActivityRequest === undefined) {
      throw new runtime.RequiredError('createBuyerActivityRequest','Required parameter requestParameters.createBuyerActivityRequest was null or undefined when calling createBuyerActivity.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/activity`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerActivityRequestToJSON(requestParameters.createBuyerActivityRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerActivityResponseFromJSON(jsonValue));
  }

  /**
   * Records the look and returns whether Crossly has the item and at what price. Send an identifier and a store DOMAIN — a full URL is refused. Nothing about the page itself is stored.
   * Report an item your user is looking at, and get our answer.
   */
  async createBuyerActivity(requestParameters: CreateBuyerActivityOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerActivityResponse> {
    const response = await this.createBuyerActivityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Spends money: if you win, your saved card is charged when the auction closes, with nobody present. Requires buyer:checkout:write AND this key switched on at PUT /v1/buyer/checkout/controls; the bid’s maximum (or amount) is checked against the key’s per-order and daily ceilings. Amounts are integer cents. `leading: false` means a standing proxy bid outbid you at once. Send an Idempotency-Key: a retried bid is a second bid.
   * Place a bid, optionally with a proxy maximum. A WINNING BID IS CHARGED AUTOMATICALLY.
   */
  async createBuyerAuctionBidRaw(requestParameters: CreateBuyerAuctionBidOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerAuctionBidResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerAuctionBid.');
    }

    if (requestParameters.createBuyerAuctionBidRequest === null || requestParameters.createBuyerAuctionBidRequest === undefined) {
      throw new runtime.RequiredError('createBuyerAuctionBidRequest','Required parameter requestParameters.createBuyerAuctionBidRequest was null or undefined when calling createBuyerAuctionBid.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/auctions/{slug}/bids`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerAuctionBidRequestToJSON(requestParameters.createBuyerAuctionBidRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerAuctionBidResponseFromJSON(jsonValue));
  }

  /**
   * Spends money: if you win, your saved card is charged when the auction closes, with nobody present. Requires buyer:checkout:write AND this key switched on at PUT /v1/buyer/checkout/controls; the bid’s maximum (or amount) is checked against the key’s per-order and daily ceilings. Amounts are integer cents. `leading: false` means a standing proxy bid outbid you at once. Send an Idempotency-Key: a retried bid is a second bid.
   * Place a bid, optionally with a proxy maximum. A WINNING BID IS CHARGED AUTOMATICALLY.
   */
  async createBuyerAuctionBid(requestParameters: CreateBuyerAuctionBidOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerAuctionBidResponse> {
    const response = await this.createBuyerAuctionBidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns a Stripe client secret to confirm on the buyer’s device (3-D Secure, a new card). Charges nothing by itself. `paid: true` means there is nothing left to pay.
   * Pay for an auction you won whose automatic charge did not go through.
   */
  async createBuyerAuctionPayRaw(requestParameters: CreateBuyerAuctionPayRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerAuctionPayResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerAuctionPay.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/auctions/{slug}/pay`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerAuctionPayResponseFromJSON(jsonValue));
  }

  /**
   * Returns a Stripe client secret to confirm on the buyer’s device (3-D Secure, a new card). Charges nothing by itself. `paid: true` means there is nothing left to pay.
   * Pay for an auction you won whose automatic charge did not go through.
   */
  async createBuyerAuctionPay(requestParameters: CreateBuyerAuctionPayRequest, initOverrides?: RequestInit): Promise<CreateBuyerAuctionPayResponse> {
    const response = await this.createBuyerAuctionPayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * With 12 hours or more left every bid of yours is withdrawn; inside 12 hours only bids placed in the last hour. Proxy answers your bid triggered are withdrawn with it.
   * Retract your bids under eBay’s rules — a typo, a changed listing, or an unreachable seller.
   */
  async createBuyerAuctionRetractRaw(requestParameters: CreateBuyerAuctionRetractOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerAuctionRetractResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerAuctionRetract.');
    }

    if (requestParameters.createBuyerAuctionRetractRequest === null || requestParameters.createBuyerAuctionRetractRequest === undefined) {
      throw new runtime.RequiredError('createBuyerAuctionRetractRequest','Required parameter requestParameters.createBuyerAuctionRetractRequest was null or undefined when calling createBuyerAuctionRetract.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/auctions/{slug}/retract`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerAuctionRetractRequestToJSON(requestParameters.createBuyerAuctionRetractRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerAuctionRetractResponseFromJSON(jsonValue));
  }

  /**
   * With 12 hours or more left every bid of yours is withdrawn; inside 12 hours only bids placed in the last hour. Proxy answers your bid triggered are withdrawn with it.
   * Retract your bids under eBay’s rules — a typo, a changed listing, or an unreachable seller.
   */
  async createBuyerAuctionRetract(requestParameters: CreateBuyerAuctionRetractOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerAuctionRetractResponse> {
    const response = await this.createBuyerAuctionRetractRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create an outfit board.
   */
  async createBuyerBoardRaw(requestParameters: CreateBuyerBoardOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerBoardResponse>> {
    if (requestParameters.createBuyerBoardRequest === null || requestParameters.createBuyerBoardRequest === undefined) {
      throw new runtime.RequiredError('createBuyerBoardRequest','Required parameter requestParameters.createBuyerBoardRequest was null or undefined when calling createBuyerBoard.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerBoardRequestToJSON(requestParameters.createBuyerBoardRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerBoardResponseFromJSON(jsonValue));
  }

  /**
   * Create an outfit board.
   */
  async createBuyerBoard(requestParameters: CreateBuyerBoardOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerBoardResponse> {
    const response = await this.createBuyerBoardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a listing (by slug) to a board, at the next free spot.
   */
  async createBuyerBoardItemRaw(requestParameters: CreateBuyerBoardItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerBoardItem.');
    }

    if (requestParameters.createBuyerBoardItemRequest === null || requestParameters.createBuyerBoardItemRequest === undefined) {
      throw new runtime.RequiredError('createBuyerBoardItemRequest','Required parameter requestParameters.createBuyerBoardItemRequest was null or undefined when calling createBuyerBoardItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerBoardItemRequestToJSON(requestParameters.createBuyerBoardItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Add a listing (by slug) to a board, at the next free spot.
   */
  async createBuyerBoardItem(requestParameters: CreateBuyerBoardItemOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerBoardItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Hold a spot in a pick-your-spot break, then buy it through checkout before the hold lapses.
   */
  async createBuyerBreakSpotHoldRaw(requestParameters: CreateBuyerBreakSpotHoldRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerBreakSpotHoldResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerBreakSpotHold.');
    }

    if (requestParameters.spotId === null || requestParameters.spotId === undefined) {
      throw new runtime.RequiredError('spotId','Required parameter requestParameters.spotId was null or undefined when calling createBuyerBreakSpotHold.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/breaks/{id}/spots/{spotId}/hold`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"spotId"}}`, encodeURIComponent(String(requestParameters.spotId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerBreakSpotHoldResponseFromJSON(jsonValue));
  }

  /**
   * Hold a spot in a pick-your-spot break, then buy it through checkout before the hold lapses.
   */
  async createBuyerBreakSpotHold(requestParameters: CreateBuyerBreakSpotHoldRequest, initOverrides?: RequestInit): Promise<CreateBuyerBreakSpotHoldResponse> {
    const response = await this.createBuyerBreakSpotHoldRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask Crossly to buy an item back under its buyback guarantee.
   */
  async createBuyerBuybackRequestRaw(requestParameters: CreateBuyerBuybackRequestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerBuybackRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/buybacks/{id}/request`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Ask Crossly to buy an item back under its buyback guarantee.
   */
  async createBuyerBuybackRequest(requestParameters: CreateBuyerBuybackRequestRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerBuybackRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a listing to your cart.
   */
  async createBuyerCartItemRaw(requestParameters: CreateBuyerCartItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCartItemResponse>> {
    if (requestParameters.createBuyerCartItemRequest === null || requestParameters.createBuyerCartItemRequest === undefined) {
      throw new runtime.RequiredError('createBuyerCartItemRequest','Required parameter requestParameters.createBuyerCartItemRequest was null or undefined when calling createBuyerCartItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart/items`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCartItemRequestToJSON(requestParameters.createBuyerCartItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCartItemResponseFromJSON(jsonValue));
  }

  /**
   * Add a listing to your cart.
   */
  async createBuyerCartItem(requestParameters: CreateBuyerCartItemOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerCartItemResponse> {
    const response = await this.createBuyerCartItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns the whole saved list. A line from an accepted offer cannot be saved — its price only holds in the cart.
   * Move a cart line to saved-for-later.
   */
  async createBuyerCartItemSaveForLaterRaw(requestParameters: CreateBuyerCartItemSaveForLaterRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCartResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCartItemSaveForLater.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart/items/{id}/save-for-later`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCartResponseFromJSON(jsonValue));
  }

  /**
   * Returns the whole saved list. A line from an accepted offer cannot be saved — its price only holds in the cart.
   * Move a cart line to saved-for-later.
   */
  async createBuyerCartItemSaveForLater(requestParameters: CreateBuyerCartItemSaveForLaterRequest, initOverrides?: RequestInit): Promise<BuyerCartResponse> {
    const response = await this.createBuyerCartItemSaveForLaterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cart optimizer: send a shopping list (one item per line, \"2 Charizard Base Set\") and get the cheapest delivered basket across sellers — one pick per line, items + each seller’s shipping with free-shipping thresholds applied. fewestPackages prefers fewer sellers. Nothing is added to the cart.
   */
  async createBuyerCartOptimizerRaw(requestParameters: CreateBuyerCartOptimizerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCartOptimizerResponse>> {
    if (requestParameters.createBuyerCartOptimizerRequest === null || requestParameters.createBuyerCartOptimizerRequest === undefined) {
      throw new runtime.RequiredError('createBuyerCartOptimizerRequest','Required parameter requestParameters.createBuyerCartOptimizerRequest was null or undefined when calling createBuyerCartOptimizer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart-optimizer`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCartOptimizerRequestToJSON(requestParameters.createBuyerCartOptimizerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCartOptimizerResponseFromJSON(jsonValue));
  }

  /**
   * Cart optimizer: send a shopping list (one item per line, \"2 Charizard Base Set\") and get the cheapest delivered basket across sellers — one pick per line, items + each seller’s shipping with free-shipping thresholds applied. fewestPackages prefers fewer sellers. Nothing is added to the cart.
   */
  async createBuyerCartOptimizer(requestParameters: CreateBuyerCartOptimizerOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerCartOptimizerResponse> {
    const response = await this.createBuyerCartOptimizerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Runs the real checkout cascade and returns the totals instead of charging. Nothing is purchased. `taxComplete: false` means there is no saved delivery address, so the total is a floor rather than a final figure. `shippingOptions` lists each seller’s shipping services; send `shippingServiceBySeller` to price a different speed (an id the seller does not offer to the destination is a 400). Optional body: `{ \"shippingServiceBySeller\": { \"<sellerUserId>\": \"<serviceId>\" } }` — omitted sellers get the cheapest service; `registryToken` prices it as a gift shipped to that registry. (No body JSON schema: existing callers POST with none.)
   * Price the cart, delivered — item, shipping, tax, total.
   */
  async createBuyerCartQuoteRaw(requestParameters: CreateBuyerCartQuoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCartQuoteResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart/quote`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCartQuoteRequestToJSON(requestParameters.createBuyerCartQuoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCartQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Runs the real checkout cascade and returns the totals instead of charging. Nothing is purchased. `taxComplete: false` means there is no saved delivery address, so the total is a floor rather than a final figure. `shippingOptions` lists each seller’s shipping services; send `shippingServiceBySeller` to price a different speed (an id the seller does not offer to the destination is a 400). Optional body: `{ \"shippingServiceBySeller\": { \"<sellerUserId>\": \"<serviceId>\" } }` — omitted sellers get the cheapest service; `registryToken` prices it as a gift shipped to that registry. (No body JSON schema: existing callers POST with none.)
   * Price the cart, delivered — item, shipping, tax, total.
   */
  async createBuyerCartQuote(requestParameters: CreateBuyerCartQuoteOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateBuyerCartQuoteResponse> {
    const response = await this.createBuyerCartQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Refused when the item has sold or delisted. Returns the remaining saved list.
   * Move a saved item back into your cart, at today’s price.
   */
  async createBuyerCartSavedMoveToCartRaw(requestParameters: CreateBuyerCartSavedMoveToCartRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCartResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCartSavedMoveToCart.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart/saved/{id}/move-to-cart`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCartResponseFromJSON(jsonValue));
  }

  /**
   * Refused when the item has sold or delisted. Returns the remaining saved list.
   * Move a saved item back into your cart, at today’s price.
   */
  async createBuyerCartSavedMoveToCart(requestParameters: CreateBuyerCartSavedMoveToCartRequest, initOverrides?: RequestInit): Promise<BuyerCartResponse> {
    const response = await this.createBuyerCartSavedMoveToCartRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * In cents, at most what you paid. The case goes back to the seller for 72 hours.
   * Propose your own refund figure on a case.
   */
  async createBuyerCaseCounterRaw(requestParameters: CreateBuyerCaseCounterOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCaseCounter.');
    }

    if (requestParameters.createBuyerCaseCounterRequest === null || requestParameters.createBuyerCaseCounterRequest === undefined) {
      throw new runtime.RequiredError('createBuyerCaseCounterRequest','Required parameter requestParameters.createBuyerCaseCounterRequest was null or undefined when calling createBuyerCaseCounter.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cases/{id}/counter`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCaseCounterRequestToJSON(requestParameters.createBuyerCaseCounterRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * In cents, at most what you paid. The case goes back to the seller for 72 hours.
   * Propose your own refund figure on a case.
   */
  async createBuyerCaseCounter(requestParameters: CreateBuyerCaseCounterOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerCaseCounterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Hands the case to Crossly’s reviewers. Refused once it is closed or already escalated.
   * Ask Crossly to step in on a case.
   */
  async createBuyerCaseEscalateRaw(requestParameters: CreateBuyerCaseEscalateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCaseEscalate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cases/{id}/escalate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Hands the case to Crossly’s reviewers. Refused once it is closed or already escalated.
   * Ask Crossly to step in on a case.
   */
  async createBuyerCaseEscalate(requestParameters: CreateBuyerCaseEscalateRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerCaseEscalateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Post a message on a case thread.
   */
  async createBuyerCaseMessageRaw(requestParameters: CreateBuyerCaseMessageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCaseMessage.');
    }

    if (requestParameters.createBuyerCaseMessageRequest === null || requestParameters.createBuyerCaseMessageRequest === undefined) {
      throw new runtime.RequiredError('createBuyerCaseMessageRequest','Required parameter requestParameters.createBuyerCaseMessageRequest was null or undefined when calling createBuyerCaseMessage.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cases/{id}/messages`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCaseMessageRequestToJSON(requestParameters.createBuyerCaseMessageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Post a message on a case thread.
   */
  async createBuyerCaseMessage(requestParameters: CreateBuyerCaseMessageOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerCaseMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accepting refunds the offered amount and closes the case. Rejecting hands it back to the seller for 72 hours. To propose your own figure instead, use the counter endpoint.
   * Accept or reject the seller’s partial-refund offer on a case.
   */
  async createBuyerCaseRespondRaw(requestParameters: CreateBuyerCaseRespondOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCaseRespond.');
    }

    if (requestParameters.createBuyerCaseRespondRequest === null || requestParameters.createBuyerCaseRespondRequest === undefined) {
      throw new runtime.RequiredError('createBuyerCaseRespondRequest','Required parameter requestParameters.createBuyerCaseRespondRequest was null or undefined when calling createBuyerCaseRespond.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cases/{id}/respond`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCaseRespondRequestToJSON(requestParameters.createBuyerCaseRespondRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Accepting refunds the offered amount and closes the case. Rejecting hands it back to the seller for 72 hours. To propose your own figure instead, use the counter endpoint.
   * Accept or reject the seller’s partial-refund offer on a case.
   */
  async createBuyerCaseRespond(requestParameters: CreateBuyerCaseRespondOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerCaseRespondRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Closes it with no refund and lets the order complete normally. Cannot be reopened — one case per order.
   * Withdraw a case you opened.
   */
  async createBuyerCaseWithdrawRaw(requestParameters: CreateBuyerCaseWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCaseWithdraw.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cases/{id}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Closes it with no refund and lets the order complete normally. Cannot be reopened — one case per order.
   * Withdraw a case you opened.
   */
  async createBuyerCaseWithdraw(requestParameters: CreateBuyerCaseWithdrawRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerCaseWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Book a rental. Returns a Stripe PaymentIntent client secret for rent + shipping both ways + deposit; the dates are held 30 minutes for payment. Crossly buys both labels; the deposit comes back after the item does.
   */
  async createBuyerCatalogListingRentalRaw(requestParameters: CreateBuyerCatalogListingRentalOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCatalogListingRentalResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerCatalogListingRental.');
    }

    if (requestParameters.createBuyerCatalogListingRentalRequest === null || requestParameters.createBuyerCatalogListingRentalRequest === undefined) {
      throw new runtime.RequiredError('createBuyerCatalogListingRentalRequest','Required parameter requestParameters.createBuyerCatalogListingRentalRequest was null or undefined when calling createBuyerCatalogListingRental.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/rental`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCatalogListingRentalRequestToJSON(requestParameters.createBuyerCatalogListingRentalRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCatalogListingRentalResponseFromJSON(jsonValue));
  }

  /**
   * Book a rental. Returns a Stripe PaymentIntent client secret for rent + shipping both ways + deposit; the dates are held 30 minutes for payment. Crossly buys both labels; the deposit comes back after the item does.
   */
  async createBuyerCatalogListingRental(requestParameters: CreateBuyerCatalogListingRentalOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerCatalogListingRentalResponse> {
    const response = await this.createBuyerCatalogListingRentalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Price a rental: rent (the cheaper of by-the-day and by-the-week), both shipping legs once a ship-to is given, and the deposit. `problem` says why the dates can’t be booked.
   */
  async createBuyerCatalogListingRentalQuoteRaw(requestParameters: CreateBuyerCatalogListingRentalQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCatalogListingRentalQuoteResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerCatalogListingRentalQuote.');
    }

    if (requestParameters.createBuyerCatalogListingRentalRequest === null || requestParameters.createBuyerCatalogListingRentalRequest === undefined) {
      throw new runtime.RequiredError('createBuyerCatalogListingRentalRequest','Required parameter requestParameters.createBuyerCatalogListingRentalRequest was null or undefined when calling createBuyerCatalogListingRentalQuote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/rental/quote`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCatalogListingRentalRequestToJSON(requestParameters.createBuyerCatalogListingRentalRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCatalogListingRentalQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Price a rental: rent (the cheaper of by-the-day and by-the-week), both shipping legs once a ship-to is given, and the deposit. `problem` says why the dates can’t be booked.
   */
  async createBuyerCatalogListingRentalQuote(requestParameters: CreateBuyerCatalogListingRentalQuoteRequest, initOverrides?: RequestInit): Promise<CreateBuyerCatalogListingRentalQuoteResponse> {
    const response = await this.createBuyerCatalogListingRentalQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask the seller for a video of an item (one open request per item). The seller is notified; their answer appears on the listing for every buyer.
   */
  async createBuyerCatalogListingVideoRequestRaw(requestParameters: CreateBuyerCatalogListingVideoRequestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCatalogListingVideoRequestResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerCatalogListingVideoRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/video-requests`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerCatalogListingVideoRequestRequestToJSON(requestParameters.createBuyerCatalogListingVideoRequestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCatalogListingVideoRequestResponseFromJSON(jsonValue));
  }

  /**
   * Ask the seller for a video of an item (one open request per item). The seller is notified; their answer appears on the listing for every buyer.
   */
  async createBuyerCatalogListingVideoRequest(requestParameters: CreateBuyerCatalogListingVideoRequestOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerCatalogListingVideoRequestResponse> {
    const response = await this.createBuyerCatalogListingVideoRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a buyer company: name, taxId?, website?. You become its owner; a user is in at most one company.
   */
  async createBuyerCompanyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCompanyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCompanyResponseFromJSON(jsonValue));
  }

  /**
   * Create a buyer company: name, taxId?, website?. You become its owner; a user is in at most one company.
   */
  async createBuyerCompany(initOverrides?: RequestInit): Promise<BuyerCompanyResponse> {
    const response = await this.createBuyerCompanyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Ask for approval of a trade order above your limit: sellerUserId, amountCents, note?, poReference?. Good for 7 days, used once at checkout.
   */
  async createBuyerCompanyApprovalRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCompanyApprovalResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company/approvals`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCompanyApprovalResponseFromJSON(jsonValue));
  }

  /**
   * Ask for approval of a trade order above your limit: sellerUserId, amountCents, note?, poReference?. Good for 7 days, used once at checkout.
   */
  async createBuyerCompanyApproval(initOverrides?: RequestInit): Promise<CreateBuyerCompanyApprovalResponse> {
    const response = await this.createBuyerCompanyApprovalRaw(initOverrides);
    return await response.value();
  }

  /**
   * Approve or decline a pending request (owner, accounts payable): decision approved | declined, note?.
   */
  async createBuyerCompanyApprovalDecideRaw(requestParameters: CreateBuyerCompanyApprovalDecideRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerCompanyApprovalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerCompanyApprovalDecide.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company/approvals/{id}/decide`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerCompanyApprovalResponseFromJSON(jsonValue));
  }

  /**
   * Approve or decline a pending request (owner, accounts payable): decision approved | declined, note?.
   */
  async createBuyerCompanyApprovalDecide(requestParameters: CreateBuyerCompanyApprovalDecideRequest, initOverrides?: RequestInit): Promise<CreateBuyerCompanyApprovalResponse> {
    const response = await this.createBuyerCompanyApprovalDecideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite a teammate by email (owner): role owner | buyer | accounts_payable | viewer, approvalLimitCents for a buyer (orders above it need an approval).
   */
  async createBuyerCompanyMemberRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCompanyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company/members`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCompanyResponseFromJSON(jsonValue));
  }

  /**
   * Invite a teammate by email (owner): role owner | buyer | accounts_payable | viewer, approvalLimitCents for a buyer (orders above it need an approval).
   */
  async createBuyerCompanyMember(initOverrides?: RequestInit): Promise<BuyerCompanyResponse> {
    const response = await this.createBuyerCompanyMemberRaw(initOverrides);
    return await response.value();
  }

  /**
   * Invite a friend into a chat with a seller: a single-use link (7 days) that makes whoever opens it a guest who can read and post. Only the thread’s buyer can invite; at most 5 guests.
   */
  async createBuyerConversationInviteRaw(requestParameters: CreateBuyerConversationInviteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWishlistInviteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerConversationInvite.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/conversations/{id}/invite`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWishlistInviteResponseFromJSON(jsonValue));
  }

  /**
   * Invite a friend into a chat with a seller: a single-use link (7 days) that makes whoever opens it a guest who can read and post. Only the thread’s buyer can invite; at most 5 guests.
   */
  async createBuyerConversationInvite(requestParameters: CreateBuyerConversationInviteRequest, initOverrides?: RequestInit): Promise<CreateBuyerWishlistInviteResponse> {
    const response = await this.createBuyerConversationInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a chat you were invited into, as a guest.
   */
  async createBuyerConversationJoinRaw(requestParameters: CreateBuyerConversationJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerConversationJoinResponse>> {
    if (requestParameters.token === null || requestParameters.token === undefined) {
      throw new runtime.RequiredError('token','Required parameter requestParameters.token was null or undefined when calling createBuyerConversationJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/conversations/join/{token}`.replace(`{${"token"}}`, encodeURIComponent(String(requestParameters.token))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerConversationJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join a chat you were invited into, as a guest.
   */
  async createBuyerConversationJoin(requestParameters: CreateBuyerConversationJoinRequest, initOverrides?: RequestInit): Promise<CreateBuyerConversationJoinResponse> {
    const response = await this.createBuyerConversationJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * RSVP to an event: going (counts against its capacity) or interested.
   */
  async createBuyerEventRsvpRaw(requestParameters: CreateBuyerEventRsvpOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerEventRsvpResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerEventRsvp.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/events/{slug}/rsvp`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerEventRsvpRequestToJSON(requestParameters.createBuyerEventRsvpRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerEventRsvpResponseFromJSON(jsonValue));
  }

  /**
   * RSVP to an event: going (counts against its capacity) or interested.
   */
  async createBuyerEventRsvp(requestParameters: CreateBuyerEventRsvpOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerEventRsvpResponse> {
    const response = await this.createBuyerEventRsvpRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each entry is checked on its own — one refused comment never sinks the others; read `data[].ok`. Orders to review come from GET /v1/buyer/feedback/pending.
   * Leave feedback on up to 25 orders at once, with optional detailed seller ratings.
   */
  async createBuyerFeedbackRaw(requestParameters: CreateBuyerFeedbackOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerFeedbackResponse>> {
    if (requestParameters.createBuyerFeedbackRequest === null || requestParameters.createBuyerFeedbackRequest === undefined) {
      throw new runtime.RequiredError('createBuyerFeedbackRequest','Required parameter requestParameters.createBuyerFeedbackRequest was null or undefined when calling createBuyerFeedback.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/feedback`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerFeedbackRequestToJSON(requestParameters.createBuyerFeedbackRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerFeedbackResponseFromJSON(jsonValue));
  }

  /**
   * Each entry is checked on its own — one refused comment never sinks the others; read `data[].ok`. Orders to review come from GET /v1/buyer/feedback/pending.
   * Leave feedback on up to 25 orders at once, with optional detailed seller ratings.
   */
  async createBuyerFeedback(requestParameters: CreateBuyerFeedbackOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerFeedbackResponse> {
    const response = await this.createBuyerFeedbackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save a reference garment (flat measurements, inches) to compare listings against.
   */
  async createBuyerFitRefRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse2>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/fit/refs`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse2FromJSON(jsonValue));
  }

  /**
   * Save a reference garment (flat measurements, inches) to compare listings against.
   */
  async createBuyerFitRef(initOverrides?: RequestInit): Promise<BuyerResponse2> {
    const response = await this.createBuyerFitRefRaw(initOverrides);
    return await response.value();
  }

  /**
   * Clear the \"new listings\" count on a followed seller, or on all of them.
   */
  async createBuyerFollowingSellerSeenRaw(requestParameters: CreateBuyerFollowingSellerSeenOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerFollowingSellerSeenResponse>> {
    if (requestParameters.createBuyerFollowingSellerSeenRequest === null || requestParameters.createBuyerFollowingSellerSeenRequest === undefined) {
      throw new runtime.RequiredError('createBuyerFollowingSellerSeenRequest','Required parameter requestParameters.createBuyerFollowingSellerSeenRequest was null or undefined when calling createBuyerFollowingSellerSeen.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/following/sellers/seen`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerFollowingSellerSeenRequestToJSON(requestParameters.createBuyerFollowingSellerSeenRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerFollowingSellerSeenResponseFromJSON(jsonValue));
  }

  /**
   * Clear the \"new listings\" count on a followed seller, or on all of them.
   */
  async createBuyerFollowingSellerSeen(requestParameters: CreateBuyerFollowingSellerSeenOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerFollowingSellerSeenResponse> {
    const response = await this.createBuyerFollowingSellerSeenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Creates an unpaid card and a Stripe PaymentIntent, and returns its client secret. Nothing is charged until the PaymentIntent is confirmed; the code is emailed to the recipient once payment clears (at deliverAt, if given) and is never returned here. $10–$500. Cards and their credit expire 5 years after purchase. Idempotency-Key required.
   * Start a gift card purchase.
   */
  async createBuyerGiftCardRaw(requestParameters: CreateBuyerGiftCardOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerGiftCardResponse>> {
    if (requestParameters.createBuyerGiftCardRequest === null || requestParameters.createBuyerGiftCardRequest === undefined) {
      throw new runtime.RequiredError('createBuyerGiftCardRequest','Required parameter requestParameters.createBuyerGiftCardRequest was null or undefined when calling createBuyerGiftCard.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/gift-cards`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerGiftCardRequestToJSON(requestParameters.createBuyerGiftCardRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerGiftCardResponseFromJSON(jsonValue));
  }

  /**
   * Creates an unpaid card and a Stripe PaymentIntent, and returns its client secret. Nothing is charged until the PaymentIntent is confirmed; the code is emailed to the recipient once payment clears (at deliverAt, if given) and is never returned here. $10–$500. Cards and their credit expire 5 years after purchase. Idempotency-Key required.
   * Start a gift card purchase.
   */
  async createBuyerGiftCard(requestParameters: CreateBuyerGiftCardOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerGiftCardResponse> {
    const response = await this.createBuyerGiftCardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Adds the card’s value to the token owner’s Crossly balance (Crossly Bucks today; CBX granted balance when Crossly issues CBX), spendable at checkout. One redemption per card. The credit keeps the card’s expiry date. Refusals: 404 invalid_code, 409 already_redeemed / not_paid / void / expired.
   * Redeem a gift card code into your own balance.
   */
  async createBuyerGiftCardRedeemRaw(requestParameters: CreateBuyerGiftCardRedeemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerGiftCardRedeemResponse>> {
    if (requestParameters.createBuyerGiftCardRedeemRequest === null || requestParameters.createBuyerGiftCardRedeemRequest === undefined) {
      throw new runtime.RequiredError('createBuyerGiftCardRedeemRequest','Required parameter requestParameters.createBuyerGiftCardRedeemRequest was null or undefined when calling createBuyerGiftCardRedeem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/gift-cards/redeem`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerGiftCardRedeemRequestToJSON(requestParameters.createBuyerGiftCardRedeemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerGiftCardRedeemResponseFromJSON(jsonValue));
  }

  /**
   * Adds the card’s value to the token owner’s Crossly balance (Crossly Bucks today; CBX granted balance when Crossly issues CBX), spendable at checkout. One redemption per card. The credit keeps the card’s expiry date. Refusals: 404 invalid_code, 409 already_redeemed / not_paid / void / expired.
   * Redeem a gift card code into your own balance.
   */
  async createBuyerGiftCardRedeem(requestParameters: CreateBuyerGiftCardRedeemOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerGiftCardRedeemResponse> {
    const response = await this.createBuyerGiftCardRedeemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a group buy with a quantity (up to its per-buyer max): a hold (or, for pay-now pools, a charge refunded the difference) at the starting price, settled at the price the group reaches. `linkToken` opens a link-only pool. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerGroupBuyJoinRaw(requestParameters: CreateBuyerGroupBuyJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerGroupBuyJoinResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerGroupBuyJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/group-buys/{id}/join`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerGroupBuyJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join a group buy with a quantity (up to its per-buyer max): a hold (or, for pay-now pools, a charge refunded the difference) at the starting price, settled at the price the group reaches. `linkToken` opens a link-only pool. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerGroupBuyJoin(requestParameters: CreateBuyerGroupBuyJoinRequest, initOverrides?: RequestInit): Promise<CreateBuyerGroupBuyJoinResponse> {
    const response = await this.createBuyerGroupBuyJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave a group buy and release your hold.
   */
  async createBuyerGroupBuyLeaveRaw(requestParameters: CreateBuyerGroupBuyLeaveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerGroupBuyLeave.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/group-buys/{id}/leave`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Leave a group buy and release your hold.
   */
  async createBuyerGroupBuyLeave(requestParameters: CreateBuyerGroupBuyLeaveRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerGroupBuyLeaveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a buyer-agent hunt — over a search (filters), or auto-buy on one listing (listingSlug: buy it once its price, sale applied, is within maxPriceCents). `offer` and `buy` modes also need buyer:checkout:write, and the budget is checked against this key’s spending controls.
   */
  async createBuyerHuntRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse2>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/hunts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse2FromJSON(jsonValue));
  }

  /**
   * Start a buyer-agent hunt — over a search (filters), or auto-buy on one listing (listingSlug: buy it once its price, sale applied, is within maxPriceCents). `offer` and `buy` modes also need buyer:checkout:write, and the budget is checked against this key’s spending controls.
   */
  async createBuyerHunt(initOverrides?: RequestInit): Promise<BuyerResponse2> {
    const response = await this.createBuyerHuntRaw(initOverrides);
    return await response.value();
  }

  /**
   * Accept Crossly’s instant offer on a collection item. Ops then send a prepaid label; the store credit is paid once the item arrives and checks out.
   */
  async createBuyerInstantOfferAcceptRaw(requestParameters: CreateBuyerInstantOfferAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerInstantOfferAccept.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/instant-offers/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Accept Crossly’s instant offer on a collection item. Ops then send a prepaid label; the store credit is paid once the item arrives and checks out.
   */
  async createBuyerInstantOfferAccept(requestParameters: CreateBuyerInstantOfferAcceptRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerInstantOfferAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a layaway: everything paid comes back except the layaway fee (10% of the price, at most $15).
   */
  async createBuyerLayawayCancelRaw(requestParameters: CreateBuyerLayawayCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerLayawayResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerLayawayCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/layaways/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerLayawayResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a layaway: everything paid comes back except the layaway fee (10% of the price, at most $15).
   */
  async createBuyerLayawayCancel(requestParameters: CreateBuyerLayawayCancelRequest, initOverrides?: RequestInit): Promise<BuyerLayawayResponse> {
    const response = await this.createBuyerLayawayCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pay some (at least $1) or all of what is left now, on the saved card. Paid in full, it ships.
   */
  async createBuyerLayawayPayRaw(requestParameters: CreateBuyerLayawayPayOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerLayawayResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerLayawayPay.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/layaways/{id}/pay`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerLayawayPayRequestToJSON(requestParameters.createBuyerLayawayPayRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerLayawayResponseFromJSON(jsonValue));
  }

  /**
   * Pay some (at least $1) or all of what is left now, on the saved card. Paid in full, it ships.
   */
  async createBuyerLayawayPay(requestParameters: CreateBuyerLayawayPayOperationRequest, initOverrides?: RequestInit): Promise<BuyerLayawayResponse> {
    const response = await this.createBuyerLayawayPayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record the spoken summary of a listing (cached per listing version). 503 naming TTS_API_KEY when no speech provider is configured.
   */
  async createBuyerListingAudioSummaryRaw(requestParameters: CreateBuyerListingAudioSummaryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingAudioSummaryResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerListingAudioSummary.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/audio-summary`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingAudioSummaryResponseFromJSON(jsonValue));
  }

  /**
   * Record the spoken summary of a listing (cached per listing version). 503 naming TTS_API_KEY when no speech provider is configured.
   */
  async createBuyerListingAudioSummary(requestParameters: CreateBuyerListingAudioSummaryRequest, initOverrides?: RequestInit): Promise<GetBuyerListingAudioSummaryResponse> {
    const response = await this.createBuyerListingAudioSummaryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Split a purchase: one pay link per person; nobody is charged until all have paid.
   */
  async createBuyerListingSplitRaw(requestParameters: CreateBuyerListingSplitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerListingSplitResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerListingSplit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/split`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerListingSplitResponseFromJSON(jsonValue));
  }

  /**
   * Split a purchase: one pay link per person; nobody is charged until all have paid.
   */
  async createBuyerListingSplit(requestParameters: CreateBuyerListingSplitRequest, initOverrides?: RequestInit): Promise<CreateBuyerListingSplitResponse> {
    const response = await this.createBuyerListingSplitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Subscribe & save: a standing order charged to your saved card every interval. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerListingSubscribeRaw(requestParameters: CreateBuyerListingSubscribeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse2>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerListingSubscribe.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/subscribe`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse2FromJSON(jsonValue));
  }

  /**
   * Subscribe & save: a standing order charged to your saved card every interval. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerListingSubscribe(requestParameters: CreateBuyerListingSubscribeRequest, initOverrides?: RequestInit): Promise<BuyerResponse2> {
    const response = await this.createBuyerListingSubscribeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Render an AI try-on of this listing on the buyer’s own photo (base64 `photo`, or `reuseLastPhoto`). `confirmSelfAdult` must be true: the photo is of the buyer and they are 18+. Wearables only; capped per day; 503 naming TRYON_API_KEY when no image model is configured.
   */
  async createBuyerListingTryOnRaw(requestParameters: CreateBuyerListingTryOnOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerListingTryOnResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerListingTryOn.');
    }

    if (requestParameters.createBuyerListingTryOnRequest === null || requestParameters.createBuyerListingTryOnRequest === undefined) {
      throw new runtime.RequiredError('createBuyerListingTryOnRequest','Required parameter requestParameters.createBuyerListingTryOnRequest was null or undefined when calling createBuyerListingTryOn.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/try-on`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerListingTryOnRequestToJSON(requestParameters.createBuyerListingTryOnRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerListingTryOnResponseFromJSON(jsonValue));
  }

  /**
   * Render an AI try-on of this listing on the buyer’s own photo (base64 `photo`, or `reuseLastPhoto`). `confirmSelfAdult` must be true: the photo is of the buyer and they are 18+. Wearables only; capped per day; 503 naming TRYON_API_KEY when no image model is configured.
   */
  async createBuyerListingTryOn(requestParameters: CreateBuyerListingTryOnOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerListingTryOnResponse> {
    const response = await this.createBuyerListingTryOnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Spend points on a reward (Idempotency-Key required: a retry answers the same redemption). A price reward answers a single-use code.
   */
  async createBuyerLoyaltyRewardRedeemRaw(requestParameters: CreateBuyerLoyaltyRewardRedeemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerLoyaltyRewardRedeemResponse>> {
    if (requestParameters.clubId === null || requestParameters.clubId === undefined) {
      throw new runtime.RequiredError('clubId','Required parameter requestParameters.clubId was null or undefined when calling createBuyerLoyaltyRewardRedeem.');
    }

    if (requestParameters.rewardId === null || requestParameters.rewardId === undefined) {
      throw new runtime.RequiredError('rewardId','Required parameter requestParameters.rewardId was null or undefined when calling createBuyerLoyaltyRewardRedeem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/loyalty/{clubId}/rewards/{rewardId}/redeem`.replace(`{${"clubId"}}`, encodeURIComponent(String(requestParameters.clubId))).replace(`{${"rewardId"}}`, encodeURIComponent(String(requestParameters.rewardId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerLoyaltyRewardRedeemResponseFromJSON(jsonValue));
  }

  /**
   * Spend points on a reward (Idempotency-Key required: a retry answers the same redemption). A price reward answers a single-use code.
   */
  async createBuyerLoyaltyRewardRedeem(requestParameters: CreateBuyerLoyaltyRewardRedeemRequest, initOverrides?: RequestInit): Promise<CreateBuyerLoyaltyRewardRedeemResponse> {
    const response = await this.createBuyerLoyaltyRewardRedeemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Place a fixed-price market bid. SPENDS MONEY: it fills against the lowest ask at or under your price and charges your saved card (plus the fast-ship premium when fastShip is set and it fills from vault stock). deliverTo vault keeps it in your Crossly vault; gradeWith sends a raw card to a Grading run first. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerMarketBidRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerMarketBidResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/market/bids`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerMarketBidResponseFromJSON(jsonValue));
  }

  /**
   * Place a fixed-price market bid. SPENDS MONEY: it fills against the lowest ask at or under your price and charges your saved card (plus the fast-ship premium when fastShip is set and it fills from vault stock). deliverTo vault keeps it in your Crossly vault; gradeWith sends a raw card to a Grading run first. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerMarketBid(initOverrides?: RequestInit): Promise<CreateBuyerMarketBidResponse> {
    const response = await this.createBuyerMarketBidRaw(initOverrides);
    return await response.value();
  }

  /**
   * Watch a market variant: alert at or below a price, or on any drop.
   */
  async createBuyerMarketWatchRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/market/watches`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Watch a market variant: alert at or below a price, or on any drop.
   */
  async createBuyerMarketWatch(initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerMarketWatchRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sends an offer to the seller. Spends nothing — a seller accepting still leaves you to complete checkout. Offers at or above the asking price are refused; buy it instead.
   * Offer a price on a listing.
   */
  async createBuyerOfferRaw(requestParameters: CreateBuyerOfferOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerOfferResponse>> {
    if (requestParameters.createBuyerOfferRequest === null || requestParameters.createBuyerOfferRequest === undefined) {
      throw new runtime.RequiredError('createBuyerOfferRequest','Required parameter requestParameters.createBuyerOfferRequest was null or undefined when calling createBuyerOffer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/offers`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerOfferRequestToJSON(requestParameters.createBuyerOfferRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerOfferResponseFromJSON(jsonValue));
  }

  /**
   * Sends an offer to the seller. Spends nothing — a seller accepting still leaves you to complete checkout. Offers at or above the asking price are refused; buy it instead.
   * Offer a price on a listing.
   */
  async createBuyerOffer(requestParameters: CreateBuyerOfferOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerOfferResponse> {
    const response = await this.createBuyerOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only an offer with `awaitingBuyer: true` can be answered. Accepting opens a 48-hour window to pay on Crossly; it charges nothing. A counter must be below the seller’s price (in cents) and becomes a new offer waiting on the seller.
   * Answer a seller’s counteroffer — accept, decline, or counter back.
   */
  async createBuyerOfferRespondRaw(requestParameters: CreateBuyerOfferRespondOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerOfferRespondResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerOfferRespond.');
    }

    if (requestParameters.createBuyerOfferRespondRequest === null || requestParameters.createBuyerOfferRespondRequest === undefined) {
      throw new runtime.RequiredError('createBuyerOfferRespondRequest','Required parameter requestParameters.createBuyerOfferRespondRequest was null or undefined when calling createBuyerOfferRespond.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/offers/{id}/respond`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerOfferRespondRequestToJSON(requestParameters.createBuyerOfferRespondRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerOfferRespondResponseFromJSON(jsonValue));
  }

  /**
   * Only an offer with `awaitingBuyer: true` can be answered. Accepting opens a 48-hour window to pay on Crossly; it charges nothing. A counter must be below the seller’s price (in cents) and becomes a new offer waiting on the seller.
   * Answer a seller’s counteroffer — accept, decline, or counter back.
   */
  async createBuyerOfferRespond(requestParameters: CreateBuyerOfferRespondOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerOfferRespondResponse> {
    const response = await this.createBuyerOfferRespondRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Instant while the seller has not bought a label or shipped. Refused with 409 once they have (`details.shopCode`: already_shipped, label_purchased, disputed, already_refunded). Check GET /v1/buyer/orders/{id}/eligibility first.
   * Cancel an order before it ships — refunds it in full.
   */
  async createBuyerOrderCancelRaw(requestParameters: CreateBuyerOrderCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerOrderCancelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerOrderCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerOrderCancelResponseFromJSON(jsonValue));
  }

  /**
   * Instant while the seller has not bought a label or shipped. Refused with 409 once they have (`details.shopCode`: already_shipped, label_purchased, disputed, already_refunded). Check GET /v1/buyer/orders/{id}/eligibility first.
   * Cancel an order before it ships — refunds it in full.
   */
  async createBuyerOrderCancel(requestParameters: CreateBuyerOrderCancelRequest, initOverrides?: RequestInit): Promise<CreateBuyerOrderCancelResponse> {
    const response = await this.createBuyerOrderCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only after the expected delivery window — a 409 carries `details.reason` and `details.opensAt` when it is too early. The seller then has 72 hours to respond. One case per order, ever.
   * Open an item-not-received case.
   */
  async createBuyerOrderInrRaw(requestParameters: CreateBuyerOrderInrOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerOrderInrResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerOrderInr.');
    }

    if (requestParameters.createBuyerOrderInrRequest === null || requestParameters.createBuyerOrderInrRequest === undefined) {
      throw new runtime.RequiredError('createBuyerOrderInrRequest','Required parameter requestParameters.createBuyerOrderInrRequest was null or undefined when calling createBuyerOrderInr.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders/{id}/inr`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerOrderInrRequestToJSON(requestParameters.createBuyerOrderInrRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerOrderInrResponseFromJSON(jsonValue));
  }

  /**
   * Only after the expected delivery window — a 409 carries `details.reason` and `details.opensAt` when it is too early. The seller then has 72 hours to respond. One case per order, ever.
   * Open an item-not-received case.
   */
  async createBuyerOrderInr(requestParameters: CreateBuyerOrderInrOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerOrderInrResponse> {
    const response = await this.createBuyerOrderInrRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Records receipt and opens feedback. It does NOT release the seller’s money sooner or shorten your buyer protection. Closes the item-not-received entry point.
   * Confirm you received an order.
   */
  async createBuyerOrderReceivedRaw(requestParameters: CreateBuyerOrderReceivedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerOrderReceivedResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerOrderReceived.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders/{id}/received`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerOrderReceivedResponseFromJSON(jsonValue));
  }

  /**
   * Records receipt and opens feedback. It does NOT release the seller’s money sooner or shorten your buyer protection. Closes the item-not-received entry point.
   * Confirm you received an order.
   */
  async createBuyerOrderReceived(requestParameters: CreateBuyerOrderReceivedRequest, initOverrides?: RequestInit): Promise<CreateBuyerOrderReceivedResponse> {
    const response = await this.createBuyerOrderReceivedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Tip the seller on one of your shipped orders, charged to your saved card. One tip per order; $1–$500; checked against this key’s spending controls.
   */
  async createBuyerOrderTipRaw(requestParameters: CreateBuyerOrderTipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerOrderTipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerOrderTip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders/{id}/tip`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerOrderTipResponseFromJSON(jsonValue));
  }

  /**
   * Tip the seller on one of your shipped orders, charged to your saved card. One tip per order; $1–$500; checked against this key’s spending controls.
   */
  async createBuyerOrderTip(requestParameters: CreateBuyerOrderTipRequest, initOverrides?: RequestInit): Promise<CreateBuyerOrderTipResponse> {
    const response = await this.createBuyerOrderTipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reveal your current server seed and start a new one (optionally with your own client seed). Refused while an opening is awaiting payment.
   */
  async createBuyerPackFairnessRotateRaw(requestParameters: CreateBuyerPackFairnessRotateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPackFairnessResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/packs/fairness/rotate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerPackFairnessRotateRequestToJSON(requestParameters.createBuyerPackFairnessRotateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPackFairnessResponseFromJSON(jsonValue));
  }

  /**
   * Reveal your current server seed and start a new one (optionally with your own client seed). Refused while an opening is awaiting payment.
   */
  async createBuyerPackFairnessRotate(requestParameters: CreateBuyerPackFairnessRotateOperationRequest = {}, initOverrides?: RequestInit): Promise<GetBuyerPackFairnessResponse> {
    const response = await this.createBuyerPackFairnessRotateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open a pack. SPENDS MONEY: charges the pack price to your saved card, then pulls one real item by the published odds (provably fair: see /buyer/packs/fairness) into your Crossly vault. confirmAdult must be true. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerPackOpenRaw(requestParameters: CreateBuyerPackOpenOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerPackOpenResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerPackOpen.');
    }

    if (requestParameters.createBuyerPackOpenRequest === null || requestParameters.createBuyerPackOpenRequest === undefined) {
      throw new runtime.RequiredError('createBuyerPackOpenRequest','Required parameter requestParameters.createBuyerPackOpenRequest was null or undefined when calling createBuyerPackOpen.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/packs/{slug}/open`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerPackOpenRequestToJSON(requestParameters.createBuyerPackOpenRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerPackOpenResponseFromJSON(jsonValue));
  }

  /**
   * Open a pack. SPENDS MONEY: charges the pack price to your saved card, then pulls one real item by the published odds (provably fair: see /buyer/packs/fairness) into your Crossly vault. confirmAdult must be true. Checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerPackOpen(requestParameters: CreateBuyerPackOpenOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerPackOpenResponse> {
    const response = await this.createBuyerPackOpenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sell a pull straight back for Crossly credit at the pack’s buyback rate, within its window, while it is still in your vault.
   */
  async createBuyerPackOpeningSellBackRaw(requestParameters: CreateBuyerPackOpeningSellBackRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerPackOpeningSellBackResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerPackOpeningSellBack.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/pack-openings/{id}/sell-back`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerPackOpeningSellBackResponseFromJSON(jsonValue));
  }

  /**
   * Sell a pull straight back for Crossly credit at the pack’s buyback rate, within its window, while it is still in your vault.
   */
  async createBuyerPackOpeningSellBack(requestParameters: CreateBuyerPackOpeningSellBackRequest, initOverrides?: RequestInit): Promise<CreateBuyerPackOpeningSellBackResponse> {
    const response = await this.createBuyerPackOpeningSellBackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Claim a passport as the item’s current owner — the buyer of its latest Crossly sale, or (after a sale on another marketplace) with the transfer code from the card in the box — shown as “in its owner’s hands” until it sells again.
   */
  async createBuyerPassportClaimRaw(requestParameters: CreateBuyerPassportClaimOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPassportResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling createBuyerPassportClaim.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/passports/{code}/claim`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerPassportClaimRequestToJSON(requestParameters.createBuyerPassportClaimRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPassportResponseFromJSON(jsonValue));
  }

  /**
   * Claim a passport as the item’s current owner — the buyer of its latest Crossly sale, or (after a sale on another marketplace) with the transfer code from the card in the box — shown as “in its owner’s hands” until it sells again.
   */
  async createBuyerPassportClaim(requestParameters: CreateBuyerPassportClaimOperationRequest, initOverrides?: RequestInit): Promise<GetBuyerPassportResponse> {
    const response = await this.createBuyerPassportClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a protection plan. The insurer decides what is refundable (pro-rata after the free-look window); that amount goes back to the card.
   */
  async createBuyerProtectionPlanCancelRaw(requestParameters: CreateBuyerProtectionPlanCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerProtectionPlanCancelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerProtectionPlanCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/protection-plans/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerProtectionPlanCancelResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a protection plan. The insurer decides what is refundable (pro-rata after the free-look window); that amount goes back to the card.
   */
  async createBuyerProtectionPlanCancel(requestParameters: CreateBuyerProtectionPlanCancelRequest, initOverrides?: RequestInit): Promise<CreateBuyerProtectionPlanCancelResponse> {
    const response = await this.createBuyerProtectionPlanCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Say how a delivered purchase fit: true_to_size, small or large. It teaches your size memory and, pooled with other buyers, how the brand runs.
   */
  async createBuyerPurchaseFitRaw(requestParameters: CreateBuyerPurchaseFitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerPurchaseFit.');
    }

    if (requestParameters.createBuyerPurchaseFitRequest === null || requestParameters.createBuyerPurchaseFitRequest === undefined) {
      throw new runtime.RequiredError('createBuyerPurchaseFitRequest','Required parameter requestParameters.createBuyerPurchaseFitRequest was null or undefined when calling createBuyerPurchaseFit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/purchases/{id}/fit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerPurchaseFitRequestToJSON(requestParameters.createBuyerPurchaseFitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Say how a delivered purchase fit: true_to_size, small or large. It teaches your size memory and, pooled with other buyers, how the brand runs.
   */
  async createBuyerPurchaseFit(requestParameters: CreateBuyerPurchaseFitOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerPurchaseFitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Return a purchase under the seller’s policy, or send back a try-at-home item. With reason doesnt_fit, `fit` (small | large) says which way, and it feeds your size memory.
   */
  async createBuyerPurchaseReturnRaw(requestParameters: CreateBuyerPurchaseReturnRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse2>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerPurchaseReturn.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/purchases/{id}/return`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse2FromJSON(jsonValue));
  }

  /**
   * Return a purchase under the seller’s policy, or send back a try-at-home item. With reason doesnt_fit, `fit` (small | large) says which way, and it feeds your size memory.
   */
  async createBuyerPurchaseReturn(requestParameters: CreateBuyerPurchaseReturnRequest, initOverrides?: RequestInit): Promise<BuyerResponse2> {
    const response = await this.createBuyerPurchaseReturnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a gift registry (wedding, baby, birthday, housewarming, graduation, other). Items are added like any wishlist item; set shipAddressId to one of your saved addresses so guests can buy — they never see it.
   */
  async createBuyerRegistryRaw(requestParameters: CreateBuyerRegistryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerRegistryResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerRegistryRequestToJSON(requestParameters.createBuyerRegistryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerRegistryResponseFromJSON(jsonValue));
  }

  /**
   * Start a gift registry (wedding, baby, birthday, housewarming, graduation, other). Items are added like any wishlist item; set shipAddressId to one of your saved addresses so guests can buy — they never see it.
   */
  async createBuyerRegistry(requestParameters: CreateBuyerRegistryOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateBuyerRegistryResponse> {
    const response = await this.createBuyerRegistryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Tick a gift as thanked (or untick it).
   */
  async createBuyerRegistryGiftThankedRaw(requestParameters: CreateBuyerRegistryGiftThankedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerRegistryGiftThankedResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRegistryGiftThanked.');
    }

    if (requestParameters.giftId === null || requestParameters.giftId === undefined) {
      throw new runtime.RequiredError('giftId','Required parameter requestParameters.giftId was null or undefined when calling createBuyerRegistryGiftThanked.');
    }

    if (requestParameters.createBuyerRegistryGiftThankedRequest === null || requestParameters.createBuyerRegistryGiftThankedRequest === undefined) {
      throw new runtime.RequiredError('createBuyerRegistryGiftThankedRequest','Required parameter requestParameters.createBuyerRegistryGiftThankedRequest was null or undefined when calling createBuyerRegistryGiftThanked.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries/{id}/gifts/{giftId}/thanked`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"giftId"}}`, encodeURIComponent(String(requestParameters.giftId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerRegistryGiftThankedRequestToJSON(requestParameters.createBuyerRegistryGiftThankedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerRegistryGiftThankedResponseFromJSON(jsonValue));
  }

  /**
   * Tick a gift as thanked (or untick it).
   */
  async createBuyerRegistryGiftThanked(requestParameters: CreateBuyerRegistryGiftThankedOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerRegistryGiftThankedResponse> {
    const response = await this.createBuyerRegistryGiftThankedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Photograph a rental on arrival (URLs you uploaded): your side of the condition record.
   */
  async createBuyerRentalArrivalPhotoRaw(requestParameters: CreateBuyerRentalArrivalPhotoOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerRentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalArrivalPhoto.');
    }

    if (requestParameters.createBuyerRentalArrivalPhotoRequest === null || requestParameters.createBuyerRentalArrivalPhotoRequest === undefined) {
      throw new runtime.RequiredError('createBuyerRentalArrivalPhotoRequest','Required parameter requestParameters.createBuyerRentalArrivalPhotoRequest was null or undefined when calling createBuyerRentalArrivalPhoto.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/arrival-photos`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerRentalArrivalPhotoRequestToJSON(requestParameters.createBuyerRentalArrivalPhotoRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerRentalResponseFromJSON(jsonValue));
  }

  /**
   * Photograph a rental on arrival (URLs you uploaded): your side of the condition record.
   */
  async createBuyerRentalArrivalPhoto(requestParameters: CreateBuyerRentalArrivalPhotoOperationRequest, initOverrides?: RequestInit): Promise<BuyerRentalResponse> {
    const response = await this.createBuyerRentalArrivalPhotoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy the item you are renting: the price less the rent-to-own credit → clientSecret.
   */
  async createBuyerRentalBuyoutRaw(requestParameters: CreateBuyerRentalBuyoutRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerRentalBuyoutResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalBuyout.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/buyout`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerRentalBuyoutResponseFromJSON(jsonValue));
  }

  /**
   * Buy the item you are renting: the price less the rent-to-own credit → clientSecret.
   */
  async createBuyerRentalBuyout(requestParameters: CreateBuyerRentalBuyoutRequest, initOverrides?: RequestInit): Promise<CreateBuyerRentalBuyoutResponse> {
    const response = await this.createBuyerRentalBuyoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a rental that has not shipped: everything is refunded.
   */
  async createBuyerRentalCancelRaw(requestParameters: CreateBuyerRentalCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a rental that has not shipped: everything is refunded.
   */
  async createBuyerRentalCancel(requestParameters: CreateBuyerRentalCancelRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerRentalCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answer a deposit claim: accept (the claim is paid, the rest refunded) or dispute (Crossly decides).
   */
  async createBuyerRentalClaimResponseRaw(requestParameters: CreateBuyerRentalClaimResponseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalClaimResponse.');
    }

    if (requestParameters.createBuyerRentalClaimResponseRequest === null || requestParameters.createBuyerRentalClaimResponseRequest === undefined) {
      throw new runtime.RequiredError('createBuyerRentalClaimResponseRequest','Required parameter requestParameters.createBuyerRentalClaimResponseRequest was null or undefined when calling createBuyerRentalClaimResponse.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/claim-response`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerRentalClaimResponseRequestToJSON(requestParameters.createBuyerRentalClaimResponseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Answer a deposit claim: accept (the claim is paid, the rest refunded) or dispute (Crossly decides).
   */
  async createBuyerRentalClaimResponse(requestParameters: CreateBuyerRentalClaimResponseOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerRentalClaimResponseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Confirm your rental arrived.
   */
  async createBuyerRentalDeliveredRaw(requestParameters: CreateBuyerRentalDeliveredRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerRentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalDelivered.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/delivered`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerRentalResponseFromJSON(jsonValue));
  }

  /**
   * Confirm your rental arrived.
   */
  async createBuyerRentalDelivered(requestParameters: CreateBuyerRentalDeliveredRequest, initOverrides?: RequestInit): Promise<BuyerRentalResponse> {
    const response = await this.createBuyerRentalDeliveredRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask for more days. Auto-approved extensions return a clientSecret to pay with Stripe.
   */
  async createBuyerRentalExtensionRaw(requestParameters: CreateBuyerRentalExtensionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerRentalExtensionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalExtension.');
    }

    if (requestParameters.createBuyerRentalExtensionRequest === null || requestParameters.createBuyerRentalExtensionRequest === undefined) {
      throw new runtime.RequiredError('createBuyerRentalExtensionRequest','Required parameter requestParameters.createBuyerRentalExtensionRequest was null or undefined when calling createBuyerRentalExtension.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/extensions`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerRentalExtensionRequestToJSON(requestParameters.createBuyerRentalExtensionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerRentalExtensionResponseFromJSON(jsonValue));
  }

  /**
   * Ask for more days. Auto-approved extensions return a clientSecret to pay with Stripe.
   */
  async createBuyerRentalExtension(requestParameters: CreateBuyerRentalExtensionOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerRentalExtensionResponse> {
    const response = await this.createBuyerRentalExtensionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pay for an extension the seller approved → clientSecret.
   */
  async createBuyerRentalExtensionPayRaw(requestParameters: CreateBuyerRentalExtensionPayRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerRentalExtensionPayResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalExtensionPay.');
    }

    if (requestParameters.extensionId === null || requestParameters.extensionId === undefined) {
      throw new runtime.RequiredError('extensionId','Required parameter requestParameters.extensionId was null or undefined when calling createBuyerRentalExtensionPay.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/extensions/{extensionId}/pay`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"extensionId"}}`, encodeURIComponent(String(requestParameters.extensionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerRentalExtensionPayResponseFromJSON(jsonValue));
  }

  /**
   * Pay for an extension the seller approved → clientSecret.
   */
  async createBuyerRentalExtensionPay(requestParameters: CreateBuyerRentalExtensionPayRequest, initOverrides?: RequestInit): Promise<CreateBuyerRentalExtensionPayResponse> {
    const response = await this.createBuyerRentalExtensionPayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start the ID check renting needs (Stripe Identity: photo ID + selfie). Open `url` (hosted) or use `clientSecret` with Stripe.js.
   */
  async createBuyerRentalIdentityStartRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerRentalIdentityStartResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/identity/start`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerRentalIdentityStartResponseFromJSON(jsonValue));
  }

  /**
   * Start the ID check renting needs (Stripe Identity: photo ID + selfie). Open `url` (hosted) or use `clientSecret` with Stripe.js.
   */
  async createBuyerRentalIdentityStart(initOverrides?: RequestInit): Promise<CreateBuyerRentalIdentityStartResponse> {
    const response = await this.createBuyerRentalIdentityStartRaw(initOverrides);
    return await response.value();
  }

  /**
   * Say you sent your rental back (optionally with photos).
   */
  async createBuyerRentalReturnShippedRaw(requestParameters: CreateBuyerRentalReturnShippedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerRentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerRentalReturnShipped.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}/return-shipped`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerRentalReturnShippedRequestToJSON(requestParameters.createBuyerRentalReturnShippedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerRentalResponseFromJSON(jsonValue));
  }

  /**
   * Say you sent your rental back (optionally with photos).
   */
  async createBuyerRentalReturnShipped(requestParameters: CreateBuyerRentalReturnShippedOperationRequest, initOverrides?: RequestInit): Promise<BuyerRentalResponse> {
    const response = await this.createBuyerRentalReturnShippedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a return before it ships.
   */
  async createBuyerReturnCancelRaw(requestParameters: CreateBuyerReturnCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerReturnCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/returns/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a return before it ships.
   */
  async createBuyerReturnCancel(requestParameters: CreateBuyerReturnCancelRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerReturnCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add tracking to a return you shipped on your own label.
   */
  async createBuyerReturnTrackingRaw(requestParameters: CreateBuyerReturnTrackingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerReturnTracking.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/returns/{id}/tracking`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Add tracking to a return you shipped on your own label.
   */
  async createBuyerReturnTracking(requestParameters: CreateBuyerReturnTrackingRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerReturnTrackingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a seller’s loyalty club (free). Your tier’s discount then applies to their items — the best of it and any other rate you have with them, never stacked.
   */
  async createBuyerSellerClubJoinRaw(requestParameters: CreateBuyerSellerClubJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerSellerClubJoinResponse>> {
    if (requestParameters.sellerUserId === null || requestParameters.sellerUserId === undefined) {
      throw new runtime.RequiredError('sellerUserId','Required parameter requestParameters.sellerUserId was null or undefined when calling createBuyerSellerClubJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{sellerUserId}/club/join`.replace(`{${"sellerUserId"}}`, encodeURIComponent(String(requestParameters.sellerUserId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerSellerClubJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join a seller’s loyalty club (free). Your tier’s discount then applies to their items — the best of it and any other rate you have with them, never stacked.
   */
  async createBuyerSellerClubJoin(requestParameters: CreateBuyerSellerClubJoinRequest, initOverrides?: RequestInit): Promise<CreateBuyerSellerClubJoinResponse> {
    const response = await this.createBuyerSellerClubJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a seller’s loyalty club. Invite-only clubs take only invited buyers. Your tier and its perks are granted at once.
   */
  async createBuyerSellerLoyaltyJoinRaw(requestParameters: CreateBuyerSellerLoyaltyJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerSellerLoyaltyResponse>> {
    if (requestParameters.sellerUserId === null || requestParameters.sellerUserId === undefined) {
      throw new runtime.RequiredError('sellerUserId','Required parameter requestParameters.sellerUserId was null or undefined when calling createBuyerSellerLoyaltyJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{sellerUserId}/loyalty/join`.replace(`{${"sellerUserId"}}`, encodeURIComponent(String(requestParameters.sellerUserId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerSellerLoyaltyResponseFromJSON(jsonValue));
  }

  /**
   * Join a seller’s loyalty club. Invite-only clubs take only invited buyers. Your tier and its perks are granted at once.
   */
  async createBuyerSellerLoyaltyJoin(requestParameters: CreateBuyerSellerLoyaltyJoinRequest, initOverrides?: RequestInit): Promise<GetBuyerSellerLoyaltyResponse> {
    const response = await this.createBuyerSellerLoyaltyJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A second report while your first is still under review updates that report instead of filing another. `purchaseId` is attached only if it is your order from this seller.
   * Report a seller to Crossly’s trust team.
   */
  async createBuyerSellerReportRaw(requestParameters: CreateBuyerSellerReportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerStoreReportResponse>> {
    if (requestParameters.username === null || requestParameters.username === undefined) {
      throw new runtime.RequiredError('username','Required parameter requestParameters.username was null or undefined when calling createBuyerSellerReport.');
    }

    if (requestParameters.createBuyerSellerReportRequest === null || requestParameters.createBuyerSellerReportRequest === undefined) {
      throw new runtime.RequiredError('createBuyerSellerReportRequest','Required parameter requestParameters.createBuyerSellerReportRequest was null or undefined when calling createBuyerSellerReport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{username}/report`.replace(`{${"username"}}`, encodeURIComponent(String(requestParameters.username))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerSellerReportRequestToJSON(requestParameters.createBuyerSellerReportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerStoreReportResponseFromJSON(jsonValue));
  }

  /**
   * A second report while your first is still under review updates that report instead of filing another. `purchaseId` is attached only if it is your order from this seller.
   * Report a seller to Crossly’s trust team.
   */
  async createBuyerSellerReport(requestParameters: CreateBuyerSellerReportOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerStoreReportResponse> {
    const response = await this.createBuyerSellerReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a split you organised; every held share is released.
   */
  async createBuyerSplitCancelRaw(requestParameters: CreateBuyerSplitCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerSplitCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/splits/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a split you organised; every held share is released.
   */
  async createBuyerSplitCancel(requestParameters: CreateBuyerSplitCancelRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerSplitCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Files against whoever runs the store. A second report while your first is still under review updates that report instead of filing another. `purchaseId` is attached only if it is your order from this seller.
   * Report a store to Crossly’s trust team.
   */
  async createBuyerStoreReportRaw(requestParameters: CreateBuyerStoreReportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerStoreReportResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createBuyerStoreReport.');
    }

    if (requestParameters.createBuyerSellerReportRequest === null || requestParameters.createBuyerSellerReportRequest === undefined) {
      throw new runtime.RequiredError('createBuyerSellerReportRequest','Required parameter requestParameters.createBuyerSellerReportRequest was null or undefined when calling createBuyerStoreReport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/stores/{slug}/report`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerSellerReportRequestToJSON(requestParameters.createBuyerSellerReportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerStoreReportResponseFromJSON(jsonValue));
  }

  /**
   * Files against whoever runs the store. A second report while your first is still under review updates that report instead of filing another. `purchaseId` is attached only if it is your order from this seller.
   * Report a store to Crossly’s trust team.
   */
  async createBuyerStoreReport(requestParameters: CreateBuyerStoreReportRequest, initOverrides?: RequestInit): Promise<CreateBuyerStoreReportResponse> {
    const response = await this.createBuyerStoreReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a shop-together room.
   */
  async createBuyerTogetherRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerTogetherResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerTogetherResponseFromJSON(jsonValue));
  }

  /**
   * Start a shop-together room.
   */
  async createBuyerTogether(initOverrides?: RequestInit): Promise<CreateBuyerTogetherResponse> {
    const response = await this.createBuyerTogetherRaw(initOverrides);
    return await response.value();
  }

  /**
   * Add a listing to a shop-together board.
   */
  async createBuyerTogetherItemRaw(requestParameters: CreateBuyerTogetherItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling createBuyerTogetherItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together/{code}/items`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Add a listing to a shop-together board.
   */
  async createBuyerTogetherItem(requestParameters: CreateBuyerTogetherItemRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerTogetherItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Vote an item on a room’s board up (1), down (-1) or clear (0).
   */
  async createBuyerTogetherItemVoteRaw(requestParameters: CreateBuyerTogetherItemVoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling createBuyerTogetherItemVote.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerTogetherItemVote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together/{code}/items/{id}/vote`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Vote an item on a room’s board up (1), down (-1) or clear (0).
   */
  async createBuyerTogetherItemVote(requestParameters: CreateBuyerTogetherItemVoteRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerTogetherItemVoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a shop-together room by its code.
   */
  async createBuyerTogetherJoinRaw(requestParameters: CreateBuyerTogetherJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerTogetherResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling createBuyerTogetherJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together/{code}/join`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerTogetherResponseFromJSON(jsonValue));
  }

  /**
   * Join a shop-together room by its code.
   */
  async createBuyerTogetherJoin(requestParameters: CreateBuyerTogetherJoinRequest, initOverrides?: RequestInit): Promise<CreateBuyerTogetherResponse> {
    const response = await this.createBuyerTogetherJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave a shop-together room.
   */
  async createBuyerTogetherLeaveRaw(requestParameters: CreateBuyerTogetherLeaveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling createBuyerTogetherLeave.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together/{code}/leave`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Leave a shop-together room.
   */
  async createBuyerTogetherLeave(requestParameters: CreateBuyerTogetherLeaveRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerTogetherLeaveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Say something in a shop-together room.
   */
  async createBuyerTogetherMessageRaw(requestParameters: CreateBuyerTogetherMessageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling createBuyerTogetherMessage.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together/{code}/messages`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Say something in a shop-together room.
   */
  async createBuyerTogetherMessage(requestParameters: CreateBuyerTogetherMessageRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerTogetherMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Needs two or more of the seller’s items in your cart. Spends nothing; the quote applies at checkout on Crossly.
   * Ask a seller for one combined shipping total on everything of theirs in your cart.
   */
  async createBuyerTotalRequestRaw(requestParameters: CreateBuyerTotalRequestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerTotalRequestResponse>> {
    if (requestParameters.createBuyerTotalRequestRequest === null || requestParameters.createBuyerTotalRequestRequest === undefined) {
      throw new runtime.RequiredError('createBuyerTotalRequestRequest','Required parameter requestParameters.createBuyerTotalRequestRequest was null or undefined when calling createBuyerTotalRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/total-requests`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerTotalRequestRequestToJSON(requestParameters.createBuyerTotalRequestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerTotalRequestResponseFromJSON(jsonValue));
  }

  /**
   * Needs two or more of the seller’s items in your cart. Spends nothing; the quote applies at checkout on Crossly.
   * Ask a seller for one combined shipping total on everything of theirs in your cart.
   */
  async createBuyerTotalRequest(requestParameters: CreateBuyerTotalRequestOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerTotalRequestResponse> {
    const response = await this.createBuyerTotalRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sell a vault item on the market at your price. It is already authenticated, so when it sells nothing ships in: the buyer keeps it vaulted or it ships straight to them.
   */
  async createBuyerVaultListRaw(requestParameters: CreateBuyerVaultListOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerVaultListResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerVaultList.');
    }

    if (requestParameters.createBuyerVaultListRequest === null || requestParameters.createBuyerVaultListRequest === undefined) {
      throw new runtime.RequiredError('createBuyerVaultListRequest','Required parameter requestParameters.createBuyerVaultListRequest was null or undefined when calling createBuyerVaultList.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault/{id}/list`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerVaultListRequestToJSON(requestParameters.createBuyerVaultListRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerVaultListResponseFromJSON(jsonValue));
  }

  /**
   * Sell a vault item on the market at your price. It is already authenticated, so when it sells nothing ships in: the buyer keeps it vaulted or it ships straight to them.
   */
  async createBuyerVaultList(requestParameters: CreateBuyerVaultListOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerVaultListResponse> {
    const response = await this.createBuyerVaultListRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a vault item off the market; it stays stored.
   */
  async createBuyerVaultUnlistRaw(requestParameters: CreateBuyerVaultUnlistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerVaultUnlist.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault/{id}/unlist`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Take a vault item off the market; it stays stored.
   */
  async createBuyerVaultUnlist(requestParameters: CreateBuyerVaultUnlistRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.createBuyerVaultUnlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ship a vault item home, standard or expedited. The shipping, any storage it owes and the early-withdrawal fee (within 90 days of arriving) are charged to your saved card now, all checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerVaultWithdrawRaw(requestParameters: CreateBuyerVaultWithdrawOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerVaultWithdrawResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerVaultWithdraw.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault/{id}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerVaultWithdrawRequestToJSON(requestParameters.createBuyerVaultWithdrawRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerVaultWithdrawResponseFromJSON(jsonValue));
  }

  /**
   * Ship a vault item home, standard or expedited. The shipping, any storage it owes and the early-withdrawal fee (within 90 days of arriving) are charged to your saved card now, all checked against this key’s spending controls; send an Idempotency-Key.
   */
  async createBuyerVaultWithdraw(requestParameters: CreateBuyerVaultWithdrawOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerVaultWithdrawResponse> {
    const response = await this.createBuyerVaultWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply to a store\'s wholesale catalog: { message?, answers [{ id, value }], resaleCertUrl?, resaleCertState?, taxId?, businessInfo? }. The seller\'s requirements are enforced (400 trade_apply_requirements names the first one missing); the seller reviews the request.
   */
  async createBuyerWholesaleCatalogApplyRaw(requestParameters: CreateBuyerWholesaleCatalogApplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWholesaleCatalogApplyResponse>> {
    if (requestParameters.storeSlug === null || requestParameters.storeSlug === undefined) {
      throw new runtime.RequiredError('storeSlug','Required parameter requestParameters.storeSlug was null or undefined when calling createBuyerWholesaleCatalogApply.');
    }

    if (requestParameters.catalogSlug === null || requestParameters.catalogSlug === undefined) {
      throw new runtime.RequiredError('catalogSlug','Required parameter requestParameters.catalogSlug was null or undefined when calling createBuyerWholesaleCatalogApply.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply`.replace(`{${"storeSlug"}}`, encodeURIComponent(String(requestParameters.storeSlug))).replace(`{${"catalogSlug"}}`, encodeURIComponent(String(requestParameters.catalogSlug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWholesaleCatalogApplyResponseFromJSON(jsonValue));
  }

  /**
   * Apply to a store\'s wholesale catalog: { message?, answers [{ id, value }], resaleCertUrl?, resaleCertState?, taxId?, businessInfo? }. The seller\'s requirements are enforced (400 trade_apply_requirements names the first one missing); the seller reviews the request.
   */
  async createBuyerWholesaleCatalogApply(requestParameters: CreateBuyerWholesaleCatalogApplyRequest, initOverrides?: RequestInit): Promise<CreateBuyerWholesaleCatalogApplyResponse> {
    const response = await this.createBuyerWholesaleCatalogApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask a seller to quote freight for their lines in your cart (an order over their pallet threshold): { sellerUserId, weightLbs?, shipTo? { postalCode, country, city?, region?, liftgate?, dock? }, note? }. One open request per seller.
   */
  async createBuyerWholesaleFreightRequestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWholesaleFreightRequestResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/freight-requests`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWholesaleFreightRequestResponseFromJSON(jsonValue));
  }

  /**
   * Ask a seller to quote freight for their lines in your cart (an order over their pallet threshold): { sellerUserId, weightLbs?, shipTo? { postalCode, country, city?, region?, liftgate?, dock? }, note? }. One open request per seller.
   */
  async createBuyerWholesaleFreightRequest(initOverrides?: RequestInit): Promise<CreateBuyerWholesaleFreightRequestResponse> {
    const response = await this.createBuyerWholesaleFreightRequestRaw(initOverrides);
    return await response.value();
  }

  /**
   * A hosted payment page for an on-account invoice: amountCents? (part of the balance, at least $1), method? card | ach. Nothing is charged until the buyer completes the page.
   */
  async createBuyerWholesaleInvoicePayLinkRaw(requestParameters: CreateBuyerWholesaleInvoicePayLinkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWholesaleInvoicePayLinkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerWholesaleInvoicePayLink.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/invoices/{id}/pay-link`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWholesaleInvoicePayLinkResponseFromJSON(jsonValue));
  }

  /**
   * A hosted payment page for an on-account invoice: amountCents? (part of the balance, at least $1), method? card | ach. Nothing is charged until the buyer completes the page.
   */
  async createBuyerWholesaleInvoicePayLink(requestParameters: CreateBuyerWholesaleInvoicePayLinkRequest, initOverrides?: RequestInit): Promise<CreateBuyerWholesaleInvoicePayLinkResponse> {
    const response = await this.createBuyerWholesaleInvoicePayLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save an order sheet: name, lines [{ platformListingId, listingVariantId?, catalogId?, quantity }] from one seller, optional catalogId, poReference, note.
   */
  async createBuyerWholesaleOrderSheetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerWholesaleOrderSheetResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/order-sheets`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerWholesaleOrderSheetResponseFromJSON(jsonValue));
  }

  /**
   * Save an order sheet: name, lines [{ platformListingId, listingVariantId?, catalogId?, quantity }] from one seller, optional catalogId, poReference, note.
   */
  async createBuyerWholesaleOrderSheet(initOverrides?: RequestInit): Promise<BuyerWholesaleOrderSheetResponse> {
    const response = await this.createBuyerWholesaleOrderSheetRaw(initOverrides);
    return await response.value();
  }

  /**
   * Ask one seller for a quote: items [{ platformListingId, listingVariantId?, quantity, targetUnitPriceCents? }] (one seller per quote), optional catalogId, note, poReference.
   */
  async createBuyerWholesaleQuoteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerWholesaleQuoteResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/quotes`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerWholesaleQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Ask one seller for a quote: items [{ platformListingId, listingVariantId?, quantity, targetUnitPriceCents? }] (one seller per quote), optional catalogId, note, poReference.
   */
  async createBuyerWholesaleQuote(initOverrides?: RequestInit): Promise<BuyerWholesaleQuoteResponse> {
    const response = await this.createBuyerWholesaleQuoteRaw(initOverrides);
    return await response.value();
  }

  /**
   * Accept an answered quote: its priced items go into your cart at the quoted quantities, locked at the quoted prices until the quote expires (changing a line\'s quantity drops the lock). Paying happens at checkout on Crossly.
   */
  async createBuyerWholesaleQuoteAcceptRaw(requestParameters: CreateBuyerWholesaleQuoteAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWholesaleQuoteAcceptResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerWholesaleQuoteAccept.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/quotes/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWholesaleQuoteAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept an answered quote: its priced items go into your cart at the quoted quantities, locked at the quoted prices until the quote expires (changing a line\'s quantity drops the lock). Paying happens at checkout on Crossly.
   */
  async createBuyerWholesaleQuoteAccept(requestParameters: CreateBuyerWholesaleQuoteAcceptRequest, initOverrides?: RequestInit): Promise<CreateBuyerWholesaleQuoteAcceptResponse> {
    const response = await this.createBuyerWholesaleQuoteAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw a quote request that is still requested or answered.
   */
  async createBuyerWholesaleQuoteWithdrawRaw(requestParameters: CreateBuyerWholesaleQuoteWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerWholesaleQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerWholesaleQuoteWithdraw.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/quotes/{id}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerWholesaleQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Withdraw a quote request that is still requested or answered.
   */
  async createBuyerWholesaleQuoteWithdraw(requestParameters: CreateBuyerWholesaleQuoteWithdrawRequest, initOverrides?: RequestInit): Promise<BuyerWholesaleQuoteResponse> {
    const response = await this.createBuyerWholesaleQuoteWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Validate a CSV / PO against one catalog: rows [{ line, sku, quantity }] are matched by SKU (item or option SKU, or listing slug), merged per item and priced today; unmatched rows come back by line.
   */
  async createBuyerWholesaleUploadValidateRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWholesaleUploadValidateResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/upload/validate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWholesaleUploadValidateResponseFromJSON(jsonValue));
  }

  /**
   * Validate a CSV / PO against one catalog: rows [{ line, sku, quantity }] are matched by SKU (item or option SKU, or listing slug), merged per item and priced today; unmatched rows come back by line.
   */
  async createBuyerWholesaleUploadValidate(initOverrides?: RequestInit): Promise<CreateBuyerWholesaleUploadValidateResponse> {
    const response = await this.createBuyerWholesaleUploadValidateRaw(initOverrides);
    return await response.value();
  }

  /**
   * Create a wishlist.
   */
  async createBuyerWishlistRaw(requestParameters: CreateBuyerWishlistOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWishlistResponse>> {
    if (requestParameters.createBuyerWishlistRequest === null || requestParameters.createBuyerWishlistRequest === undefined) {
      throw new runtime.RequiredError('createBuyerWishlistRequest','Required parameter requestParameters.createBuyerWishlistRequest was null or undefined when calling createBuyerWishlist.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerWishlistRequestToJSON(requestParameters.createBuyerWishlistRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWishlistResponseFromJSON(jsonValue));
  }

  /**
   * Create a wishlist.
   */
  async createBuyerWishlist(requestParameters: CreateBuyerWishlistOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerWishlistResponse> {
    const response = await this.createBuyerWishlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Share a wishlist with a co-editor: a single-use link (14 days). Members add and remove items; only the owner renames, deletes or removes members. At most 20.
   */
  async createBuyerWishlistInviteRaw(requestParameters: CreateBuyerWishlistInviteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWishlistInviteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerWishlistInvite.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}/invite`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWishlistInviteResponseFromJSON(jsonValue));
  }

  /**
   * Share a wishlist with a co-editor: a single-use link (14 days). Members add and remove items; only the owner renames, deletes or removes members. At most 20.
   */
  async createBuyerWishlistInvite(requestParameters: CreateBuyerWishlistInviteRequest, initOverrides?: RequestInit): Promise<CreateBuyerWishlistInviteResponse> {
    const response = await this.createBuyerWishlistInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a listing to a wishlist.
   */
  async createBuyerWishlistItemRaw(requestParameters: CreateBuyerWishlistItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse2>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerWishlistItem.');
    }

    if (requestParameters.createBuyerWishlistItemRequest === null || requestParameters.createBuyerWishlistItemRequest === undefined) {
      throw new runtime.RequiredError('createBuyerWishlistItemRequest','Required parameter requestParameters.createBuyerWishlistItemRequest was null or undefined when calling createBuyerWishlistItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerWishlistItemRequestToJSON(requestParameters.createBuyerWishlistItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse2FromJSON(jsonValue));
  }

  /**
   * Add a listing to a wishlist.
   */
  async createBuyerWishlistItem(requestParameters: CreateBuyerWishlistItemOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse2> {
    const response = await this.createBuyerWishlistItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a wishlist you were invited to edit.
   */
  async createBuyerWishlistJoinRaw(requestParameters: CreateBuyerWishlistJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWishlistJoinResponse>> {
    if (requestParameters.token === null || requestParameters.token === undefined) {
      throw new runtime.RequiredError('token','Required parameter requestParameters.token was null or undefined when calling createBuyerWishlistJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/join/{token}`.replace(`{${"token"}}`, encodeURIComponent(String(requestParameters.token))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWishlistJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join a wishlist you were invited to edit.
   */
  async createBuyerWishlistJoin(requestParameters: CreateBuyerWishlistJoinRequest, initOverrides?: RequestInit): Promise<CreateBuyerWishlistJoinResponse> {
    const response = await this.createBuyerWishlistJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `resetLink: true` issues a new link and kills the old one, for a link that went further than intended. To stop sharing, PATCH the list with isPublic: false.
   * Share a wishlist — makes it public and returns its link.
   */
  async createBuyerWishlistShareRaw(requestParameters: CreateBuyerWishlistShareOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerWishlistShareResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerWishlistShare.');
    }

    if (requestParameters.createBuyerWishlistShareRequest === null || requestParameters.createBuyerWishlistShareRequest === undefined) {
      throw new runtime.RequiredError('createBuyerWishlistShareRequest','Required parameter requestParameters.createBuyerWishlistShareRequest was null or undefined when calling createBuyerWishlistShare.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}/share`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerWishlistShareRequestToJSON(requestParameters.createBuyerWishlistShareRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerWishlistShareResponseFromJSON(jsonValue));
  }

  /**
   * `resetLink: true` issues a new link and kills the old one, for a link that went further than intended. To stop sharing, PATCH the list with isPublic: false.
   * Share a wishlist — makes it public and returns its link.
   */
  async createBuyerWishlistShare(requestParameters: CreateBuyerWishlistShareOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerWishlistShareResponse> {
    const response = await this.createBuyerWishlistShareRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a board.
   */
  async deleteBuyerBoardRaw(requestParameters: DeleteBuyerBoardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerBoard.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Delete a board.
   */
  async deleteBuyerBoard(requestParameters: DeleteBuyerBoardRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerBoardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a listing off a board.
   */
  async deleteBuyerBoardItemRaw(requestParameters: DeleteBuyerBoardItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerBoardItem.');
    }

    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling deleteBuyerBoardItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards/{id}/items/{platformListingId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Take a listing off a board.
   */
  async deleteBuyerBoardItem(requestParameters: DeleteBuyerBoardItemRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerBoardItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Release a break spot you hold.
   */
  async deleteBuyerBreakSpotHoldRaw(requestParameters: DeleteBuyerBreakSpotHoldRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerBreakSpotHold.');
    }

    if (requestParameters.spotId === null || requestParameters.spotId === undefined) {
      throw new runtime.RequiredError('spotId','Required parameter requestParameters.spotId was null or undefined when calling deleteBuyerBreakSpotHold.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/breaks/{id}/spots/{spotId}/hold`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"spotId"}}`, encodeURIComponent(String(requestParameters.spotId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Release a break spot you hold.
   */
  async deleteBuyerBreakSpotHold(requestParameters: DeleteBuyerBreakSpotHoldRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerBreakSpotHoldRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a line from your cart.
   */
  async deleteBuyerCartItemRaw(requestParameters: DeleteBuyerCartItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerCartItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart/items/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Remove a line from your cart.
   */
  async deleteBuyerCartItem(requestParameters: DeleteBuyerCartItemRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteBuyerCartItemRaw(requestParameters, initOverrides);
  }

  /**
   * Remove an item from saved-for-later. Returns the remaining list.
   */
  async deleteBuyerCartSavedRaw(requestParameters: DeleteBuyerCartSavedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCartResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerCartSaved.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart/saved/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCartResponseFromJSON(jsonValue));
  }

  /**
   * Remove an item from saved-for-later. Returns the remaining list.
   */
  async deleteBuyerCartSaved(requestParameters: DeleteBuyerCartSavedRequest, initOverrides?: RequestInit): Promise<BuyerCartResponse> {
    const response = await this.deleteBuyerCartSavedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a member or cancel an invite (owner), or leave the company (your own member id).
   */
  async deleteBuyerCompanyMemberRaw(requestParameters: DeleteBuyerCompanyMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCompanyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerCompanyMember.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company/members/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCompanyResponseFromJSON(jsonValue));
  }

  /**
   * Remove a member or cancel an invite (owner), or leave the company (your own member id).
   */
  async deleteBuyerCompanyMember(requestParameters: DeleteBuyerCompanyMemberRequest, initOverrides?: RequestInit): Promise<BuyerCompanyResponse> {
    const response = await this.deleteBuyerCompanyMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a guest (the thread’s buyer), or leave (a guest, with your own user id).
   */
  async deleteBuyerConversationGuestRaw(requestParameters: DeleteBuyerConversationGuestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerConversationGuest.');
    }

    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling deleteBuyerConversationGuest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/conversations/{id}/guests/{userId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Remove a guest (the thread’s buyer), or leave (a guest, with your own user id).
   */
  async deleteBuyerConversationGuest(requestParameters: DeleteBuyerConversationGuestRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerConversationGuestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove your review of a creation (its vote leaves the rating with it).
   */
  async deleteBuyerCreationReviewRaw(requestParameters: DeleteBuyerCreationReviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling deleteBuyerCreationReview.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerCreationReview.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/creations/{format}/{id}/review`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Remove your review of a creation (its vote leaves the rating with it).
   */
  async deleteBuyerCreationReview(requestParameters: DeleteBuyerCreationReviewRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerCreationReviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take back your RSVP.
   */
  async deleteBuyerEventRsvpRaw(requestParameters: DeleteBuyerEventRsvpRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteBuyerEventRsvp.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/events/{slug}/rsvp`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Take back your RSVP.
   */
  async deleteBuyerEventRsvp(requestParameters: DeleteBuyerEventRsvpRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerEventRsvpRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a reference garment.
   */
  async deleteBuyerFitRefRaw(requestParameters: DeleteBuyerFitRefRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerFitRef.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/fit/refs/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Delete a reference garment.
   */
  async deleteBuyerFitRef(requestParameters: DeleteBuyerFitRefRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerFitRefRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Hide a line from your home’s guestbook.
   */
  async deleteBuyerHomeGuestbookRaw(requestParameters: DeleteBuyerHomeGuestbookRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerHomeGuestbook.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home/guestbook/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Hide a line from your home’s guestbook.
   */
  async deleteBuyerHomeGuestbook(requestParameters: DeleteBuyerHomeGuestbookRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteBuyerHomeGuestbookRaw(requestParameters, initOverrides);
  }

  /**
   * Cancel a resting market bid.
   */
  async deleteBuyerMarketBidRaw(requestParameters: DeleteBuyerMarketBidRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerMarketBid.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/market/bids/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a resting market bid.
   */
  async deleteBuyerMarketBid(requestParameters: DeleteBuyerMarketBidRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerMarketBidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop watching a market variant.
   */
  async deleteBuyerMarketWatchRaw(requestParameters: DeleteBuyerMarketWatchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerMarketWatch.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/market/watches/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Stop watching a market variant.
   */
  async deleteBuyerMarketWatch(requestParameters: DeleteBuyerMarketWatchRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerMarketWatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only a pending offer can be withdrawn — an accepted price the seller agreed to cannot be taken back here.
   * Withdraw an offer you made that the seller has not answered.
   */
  async deleteBuyerOfferRaw(requestParameters: DeleteBuyerOfferRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerOffer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/offers/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Only a pending offer can be withdrawn — an accepted price the seller agreed to cannot be taken back here.
   * Withdraw an offer you made that the seller has not answered.
   */
  async deleteBuyerOffer(requestParameters: DeleteBuyerOfferRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Viewing it again brings it back. Sellers’ view counts are unaffected.
   * Remove one listing from your recently viewed.
   */
  async deleteBuyerRecentlyViewedRaw(requestParameters: DeleteBuyerRecentlyViewedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteBuyerRecentlyViewed.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/recently-viewed/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Viewing it again brings it back. Sellers’ view counts are unaffected.
   * Remove one listing from your recently viewed.
   */
  async deleteBuyerRecentlyViewed(requestParameters: DeleteBuyerRecentlyViewedRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerRecentlyViewedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Clear your recently viewed list.
   */
  async deleteBuyerRecentlyViewed2Raw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/recently-viewed`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Clear your recently viewed list.
   */
  async deleteBuyerRecentlyViewed2(initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerRecentlyViewed2Raw(initOverrides);
    return await response.value();
  }

  /**
   * Delete a registry (and the wishlist behind it).
   */
  async deleteBuyerRegistryRaw(requestParameters: DeleteBuyerRegistryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerRegistry.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Delete a registry (and the wishlist behind it).
   */
  async deleteBuyerRegistry(requestParameters: DeleteBuyerRegistryRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerRegistryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave a seller’s loyalty club.
   */
  async deleteBuyerSellerClubJoinRaw(requestParameters: DeleteBuyerSellerClubJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.sellerUserId === null || requestParameters.sellerUserId === undefined) {
      throw new runtime.RequiredError('sellerUserId','Required parameter requestParameters.sellerUserId was null or undefined when calling deleteBuyerSellerClubJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{sellerUserId}/club/join`.replace(`{${"sellerUserId"}}`, encodeURIComponent(String(requestParameters.sellerUserId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Leave a seller’s loyalty club.
   */
  async deleteBuyerSellerClubJoin(requestParameters: DeleteBuyerSellerClubJoinRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerSellerClubJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave a seller’s loyalty club.
   */
  async deleteBuyerSellerLoyaltyJoinRaw(requestParameters: DeleteBuyerSellerLoyaltyJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.sellerUserId === null || requestParameters.sellerUserId === undefined) {
      throw new runtime.RequiredError('sellerUserId','Required parameter requestParameters.sellerUserId was null or undefined when calling deleteBuyerSellerLoyaltyJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{sellerUserId}/loyalty/join`.replace(`{${"sellerUserId"}}`, encodeURIComponent(String(requestParameters.sellerUserId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Leave a seller’s loyalty club.
   */
  async deleteBuyerSellerLoyaltyJoin(requestParameters: DeleteBuyerSellerLoyaltyJoinRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerSellerLoyaltyJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take an item you added off a room’s board.
   */
  async deleteBuyerTogetherItemRaw(requestParameters: DeleteBuyerTogetherItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling deleteBuyerTogetherItem.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerTogetherItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together/{code}/items/{id}`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Take an item you added off a room’s board.
   */
  async deleteBuyerTogetherItem(requestParameters: DeleteBuyerTogetherItemRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerTogetherItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a total request you made.
   */
  async deleteBuyerTotalRequestRaw(requestParameters: DeleteBuyerTotalRequestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerTotalRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/total-requests/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a total request you made.
   */
  async deleteBuyerTotalRequest(requestParameters: DeleteBuyerTotalRequestRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerTotalRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a try-on and its images — or pass `all` to delete every photo and result.
   */
  async deleteBuyerTryOnRaw(requestParameters: DeleteBuyerTryOnRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteBuyerTryOnResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerTryOn.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/try-ons/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteBuyerTryOnResponseFromJSON(jsonValue));
  }

  /**
   * Delete a try-on and its images — or pass `all` to delete every photo and result.
   */
  async deleteBuyerTryOn(requestParameters: DeleteBuyerTryOnRequest, initOverrides?: RequestInit): Promise<DeleteBuyerTryOnResponse> {
    const response = await this.deleteBuyerTryOnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete an order sheet.
   */
  async deleteBuyerWholesaleOrderSheetRaw(requestParameters: DeleteBuyerWholesaleOrderSheetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteBuyerWholesaleOrderSheetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerWholesaleOrderSheet.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/order-sheets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteBuyerWholesaleOrderSheetResponseFromJSON(jsonValue));
  }

  /**
   * Delete an order sheet.
   */
  async deleteBuyerWholesaleOrderSheet(requestParameters: DeleteBuyerWholesaleOrderSheetRequest, initOverrides?: RequestInit): Promise<DeleteBuyerWholesaleOrderSheetResponse> {
    const response = await this.deleteBuyerWholesaleOrderSheetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a wishlist and everything on it.
   */
  async deleteBuyerWishlistRaw(requestParameters: DeleteBuyerWishlistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerWishlist.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Delete a wishlist and everything on it.
   */
  async deleteBuyerWishlist(requestParameters: DeleteBuyerWishlistRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerWishlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a listing off a wishlist.
   */
  async deleteBuyerWishlistItemRaw(requestParameters: DeleteBuyerWishlistItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteBuyerWishlistItemResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerWishlistItem.');
    }

    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteBuyerWishlistItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}/items/{slug}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteBuyerWishlistItemResponseFromJSON(jsonValue));
  }

  /**
   * Take a listing off a wishlist.
   */
  async deleteBuyerWishlistItem(requestParameters: DeleteBuyerWishlistItemRequest, initOverrides?: RequestInit): Promise<DeleteBuyerWishlistItemResponse> {
    const response = await this.deleteBuyerWishlistItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a co-editor (the owner), or leave a list shared with you (your own user id).
   */
  async deleteBuyerWishlistMemberRaw(requestParameters: DeleteBuyerWishlistMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerWishlistMember.');
    }

    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling deleteBuyerWishlistMember.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}/members/{userId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Remove a co-editor (the owner), or leave a list shared with you (your own user id).
   */
  async deleteBuyerWishlistMember(requestParameters: DeleteBuyerWishlistMemberRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.deleteBuyerWishlistMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where you stand in one auction — your max, leading, won, must you pay.
   */
  async getBuyerAuctionMeRaw(requestParameters: GetBuyerAuctionMeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerAuctionMeResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerAuctionMe.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/auctions/{slug}/me`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerAuctionMeResponseFromJSON(jsonValue));
  }

  /**
   * Where you stand in one auction — your max, leading, won, must you pay.
   */
  async getBuyerAuctionMe(requestParameters: GetBuyerAuctionMeRequest, initOverrides?: RequestInit): Promise<GetBuyerAuctionMeResponse> {
    const response = await this.getBuyerAuctionMeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The counts behind the account badge — unread messages, offers waiting, orders to review.
   */
  async getBuyerBadgeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerBadgeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/badges`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerBadgeResponseFromJSON(jsonValue));
  }

  /**
   * The counts behind the account badge — unread messages, offers waiting, orders to review.
   */
  async getBuyerBadge(initOverrides?: RequestInit): Promise<GetBuyerBadgeResponse> {
    const response = await this.getBuyerBadgeRaw(initOverrides);
    return await response.value();
  }

  /**
   * One of your boards with its layout: each item’s x, y and width as fractions of the board, and stacking order.
   */
  async getBuyerBoardRaw(requestParameters: GetBuyerBoardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerBoardResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerBoard.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerBoardResponseFromJSON(jsonValue));
  }

  /**
   * One of your boards with its layout: each item’s x, y and width as fractions of the board, and stacking order.
   */
  async getBuyerBoard(requestParameters: GetBuyerBoardRequest, initOverrides?: RequestInit): Promise<BuyerBoardResponse> {
    const response = await this.getBuyerBoardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A shared outfit board, by its link token.
   */
  async getBuyerBoardSharedRaw(requestParameters: GetBuyerBoardSharedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerBoardResponse>> {
    if (requestParameters.token === null || requestParameters.token === undefined) {
      throw new runtime.RequiredError('token','Required parameter requestParameters.token was null or undefined when calling getBuyerBoardShared.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards/shared/{token}`.replace(`{${"token"}}`, encodeURIComponent(String(requestParameters.token))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerBoardResponseFromJSON(jsonValue));
  }

  /**
   * A shared outfit board, by its link token.
   */
  async getBuyerBoardShared(requestParameters: GetBuyerBoardSharedRequest, initOverrides?: RequestInit): Promise<BuyerBoardResponse> {
    const response = await this.getBuyerBoardSharedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A card break’s board: spots, holders, and the seed after the draw.
   */
  async getBuyerBreakRaw(requestParameters: GetBuyerBreakRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerBreakResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerBreak.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/breaks/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerBreakResponseFromJSON(jsonValue));
  }

  /**
   * A card break’s board: spots, holders, and the seed after the draw.
   */
  async getBuyerBreak(requestParameters: GetBuyerBreakRequest, initOverrides?: RequestInit): Promise<GetBuyerBreakResponse> {
    const response = await this.getBuyerBreakRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One case — its state, the message thread, and the return parcel if there is one.
   */
  async getBuyerCaseRaw(requestParameters: GetBuyerCaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCaseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerCase.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cases/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCaseResponseFromJSON(jsonValue));
  }

  /**
   * One case — its state, the message thread, and the return parcel if there is one.
   */
  async getBuyerCase(requestParameters: GetBuyerCaseRequest, initOverrides?: RequestInit): Promise<GetBuyerCaseResponse> {
    const response = await this.getBuyerCaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * This item against your size: the size you keep in this kind of item (and in this brand), whether this one is your size, smaller or larger, a warning if this brand and size ran small or large on you before, and how other buyers say the brand runs. null for an unsized item.
   */
  async getBuyerCatalogListingMySizeRaw(requestParameters: GetBuyerCatalogListingMySizeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogListingMySizeResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerCatalogListingMySize.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/my-size`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogListingMySizeResponseFromJSON(jsonValue));
  }

  /**
   * This item against your size: the size you keep in this kind of item (and in this brand), whether this one is your size, smaller or larger, a warning if this brand and size ran small or large on you before, and how other buyers say the brand runs. null for an unsized item.
   */
  async getBuyerCatalogListingMySize(requestParameters: GetBuyerCatalogListingMySizeRequest, initOverrides?: RequestInit): Promise<GetBuyerCatalogListingMySizeResponse> {
    const response = await this.getBuyerCatalogListingMySizeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The price today. When the seller has the same item live on another marketplace for less, this IS that price (`priceMatch` says where from), and `lowestAnywhere` lists the marketplaces it is guaranteed not to be cheaper on. `priceCheck` rates it against real sales of the same catalog item in the same condition over the last 180 days (great / good / fair / high, with the median and middle-half range in cents); null until there are 3+ sales from 2+ sellers.
   */
  async getBuyerCatalogListingPriceRaw(requestParameters: GetBuyerCatalogListingPriceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogListingPriceResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerCatalogListingPrice.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/price`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogListingPriceResponseFromJSON(jsonValue));
  }

  /**
   * The price today. When the seller has the same item live on another marketplace for less, this IS that price (`priceMatch` says where from), and `lowestAnywhere` lists the marketplaces it is guaranteed not to be cheaper on. `priceCheck` rates it against real sales of the same catalog item in the same condition over the last 180 days (great / good / fair / high, with the median and middle-half range in cents); null until there are 3+ sales from 2+ sellers.
   */
  async getBuyerCatalogListingPrice(requestParameters: GetBuyerCatalogListingPriceRequest, initOverrides?: RequestInit): Promise<GetBuyerCatalogListingPriceResponse> {
    const response = await this.getBuyerCatalogListingPriceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether a listing is for rent: day and week rates, the refundable deposit, length limits, the turnaround buffer, the dates already booked, and `policy`: the store return and payment policies the rental inherits (return line, protections, arrival photos, claim window, accepted methods). null when it is not for rent.
   */
  async getBuyerCatalogListingRentalRaw(requestParameters: GetBuyerCatalogListingRentalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogListingRentalResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerCatalogListingRental.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/rental`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogListingRentalResponseFromJSON(jsonValue));
  }

  /**
   * Whether a listing is for rent: day and week rates, the refundable deposit, length limits, the turnaround buffer, the dates already booked, and `policy`: the store return and payment policies the rental inherits (return line, protections, arrival photos, claim window, accepted methods). null when it is not for rent.
   */
  async getBuyerCatalogListingRental(requestParameters: GetBuyerCatalogListingRentalRequest, initOverrides?: RequestInit): Promise<GetBuyerCatalogListingRentalResponse> {
    const response = await this.getBuyerCatalogListingRentalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether Crossly takes USDC (Stripe stablecoin payments: Solana, Ethereum, Base, Polygon), and its per-order limit. Paying needs the buyer’s wallet, so it happens in the browser checkout, never unattended.
   */
  async getBuyerCheckoutUsdcRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCheckoutUsdcResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/checkout/usdc`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCheckoutUsdcResponseFromJSON(jsonValue));
  }

  /**
   * Whether Crossly takes USDC (Stripe stablecoin payments: Solana, Ethereum, Base, Polygon), and its per-order limit. Paying needs the buyer’s wallet, so it happens in the browser checkout, never unattended.
   */
  async getBuyerCheckoutUsdc(initOverrides?: RequestInit): Promise<GetBuyerCheckoutUsdcResponse> {
    const response = await this.getBuyerCheckoutUsdcRaw(initOverrides);
    return await response.value();
  }

  /**
   * What an item in your collection would fetch now: the top open bid on the market for the same variant, condition and grade, and Crossly’s instant offer in store credit when that is switched on (a quote valid for a limited time).
   */
  async getBuyerCollectionOfferRaw(requestParameters: GetBuyerCollectionOfferRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCollectionOfferResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerCollectionOffer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/collection/{id}/offer`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCollectionOfferResponseFromJSON(jsonValue));
  }

  /**
   * What an item in your collection would fetch now: the top open bid on the market for the same variant, condition and grade, and Crossly’s instant offer in store credit when that is switched on (a quote valid for a limited time).
   */
  async getBuyerCollectionOffer(requestParameters: GetBuyerCollectionOfferRequest, initOverrides?: RequestInit): Promise<GetBuyerCollectionOfferResponse> {
    const response = await this.getBuyerCollectionOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One set: every piece (owned or missing, with its lowest ask on the market), what completing it would cost now, and the leaderboard of collectors who opted in, with your rank.
   */
  async getBuyerCollectionSetRaw(requestParameters: GetBuyerCollectionSetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCollectionSetResponse>> {
    if (requestParameters.category === null || requestParameters.category === undefined) {
      throw new runtime.RequiredError('category','Required parameter requestParameters.category was null or undefined when calling getBuyerCollectionSet.');
    }

    if (requestParameters.brand === null || requestParameters.brand === undefined) {
      throw new runtime.RequiredError('brand','Required parameter requestParameters.brand was null or undefined when calling getBuyerCollectionSet.');
    }

    if (requestParameters.model === null || requestParameters.model === undefined) {
      throw new runtime.RequiredError('model','Required parameter requestParameters.model was null or undefined when calling getBuyerCollectionSet.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/collection/sets/{category}/{brand}/{model}`.replace(`{${"category"}}`, encodeURIComponent(String(requestParameters.category))).replace(`{${"brand"}}`, encodeURIComponent(String(requestParameters.brand))).replace(`{${"model"}}`, encodeURIComponent(String(requestParameters.model))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCollectionSetResponseFromJSON(jsonValue));
  }

  /**
   * One set: every piece (owned or missing, with its lowest ask on the market), what completing it would cost now, and the leaderboard of collectors who opted in, with your rank.
   */
  async getBuyerCollectionSet(requestParameters: GetBuyerCollectionSetRequest, initOverrides?: RequestInit): Promise<GetBuyerCollectionSetResponse> {
    const response = await this.getBuyerCollectionSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your buyer company (members, roles, approval limits, shared addresses), or null when you are in none.
   */
  async getBuyerCompanyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCompanyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCompanyResponseFromJSON(jsonValue));
  }

  /**
   * Your buyer company (members, roles, approval limits, shared addresses), or null when you are in none.
   */
  async getBuyerCompany(initOverrides?: RequestInit): Promise<BuyerCompanyResponse> {
    const response = await this.getBuyerCompanyRaw(initOverrides);
    return await response.value();
  }

  /**
   * A live creation\'s public page: its rating breakdown, recent reviews and whether you can review it.
   */
  async getBuyerCreationRaw(requestParameters: GetBuyerCreationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCreationResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling getBuyerCreation.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerCreation.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/creations/{format}/{id}`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCreationResponseFromJSON(jsonValue));
  }

  /**
   * A live creation\'s public page: its rating breakdown, recent reviews and whether you can review it.
   */
  async getBuyerCreation(requestParameters: GetBuyerCreationRequest, initOverrides?: RequestInit): Promise<GetBuyerCreationResponse> {
    const response = await this.getBuyerCreationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A creator storefront: profile, affiliate code, and shelves of live picks.
   */
  async getBuyerCreatorRaw(requestParameters: GetBuyerCreatorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCreatorResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling getBuyerCreator.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/creators/{handle}`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCreatorResponseFromJSON(jsonValue));
  }

  /**
   * A creator storefront: profile, affiliate code, and shelves of live picks.
   */
  async getBuyerCreator(requestParameters: GetBuyerCreatorRequest, initOverrides?: RequestInit): Promise<GetBuyerCreatorResponse> {
    const response = await this.getBuyerCreatorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A seller event: schedule, location, host, linked listings, live show, promo code, RSVP counts and your own RSVP.
   */
  async getBuyerEventRaw(requestParameters: GetBuyerEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerEventResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/events/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerEventResponseFromJSON(jsonValue));
  }

  /**
   * A seller event: schedule, location, host, linked listings, live show, promo code, RSVP counts and your own RSVP.
   */
  async getBuyerEvent(requestParameters: GetBuyerEventRequest, initOverrides?: RequestInit): Promise<GetBuyerEventResponse> {
    const response = await this.getBuyerEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Garment kinds and the measurements each takes.
   */
  async getBuyerFitVocabularyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerFitVocabularyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/fit/vocabulary`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerFitVocabularyResponseFromJSON(jsonValue));
  }

  /**
   * Garment kinds and the measurements each takes.
   */
  async getBuyerFitVocabulary(initOverrides?: RequestInit): Promise<GetBuyerFitVocabularyResponse> {
    const response = await this.getBuyerFitVocabularyRaw(initOverrides);
    return await response.value();
  }

  /**
   * The gift finder’s questions: recipients, interests, budgets.
   */
  async getBuyerGiftFinderOptionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerGiftFinderOptionResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/gift-finder/options`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerGiftFinderOptionResponseFromJSON(jsonValue));
  }

  /**
   * The gift finder’s questions: recipients, interests, budgets.
   */
  async getBuyerGiftFinderOption(initOverrides?: RequestInit): Promise<GetBuyerGiftFinderOptionResponse> {
    const response = await this.getBuyerGiftFinderOptionRaw(initOverrides);
    return await response.value();
  }

  /**
   * Share a group buy: { url (the pool with your refer-a-friend code), text (how many more units unlock the next price), imageUrl (its share card), refCode, next }. A friend who buys through it earns your refer-a-friend credit.
   */
  async getBuyerGroupBuyShareLinkRaw(requestParameters: GetBuyerGroupBuyShareLinkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerGroupBuyShareLinkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerGroupBuyShareLink.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/group-buys/{id}/share-link`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerGroupBuyShareLinkResponseFromJSON(jsonValue));
  }

  /**
   * Share a group buy: { url (the pool with your refer-a-friend code), text (how many more units unlock the next price), imageUrl (its share card), refCode, next }. A friend who buys through it earns your refer-a-friend credit.
   */
  async getBuyerGroupBuyShareLink(requestParameters: GetBuyerGroupBuyShareLinkRequest, initOverrides?: RequestInit): Promise<GetBuyerGroupBuyShareLinkResponse> {
    const response = await this.getBuyerGroupBuyShareLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your home in Crossly World (made on first read).
   */
  async getBuyerHomeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerHomeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerHomeResponseFromJSON(jsonValue));
  }

  /**
   * Your home in Crossly World (made on first read).
   */
  async getBuyerHome(initOverrides?: RequestInit): Promise<BuyerHomeResponse> {
    const response = await this.getBuyerHomeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your companion pets in Crossly World: every pet, whether it is yours, how to earn it, and the one walking with you. Earned through quests and reputation, never sold.
   */
  async getBuyerHomePetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerHomePetResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home/pets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerHomePetResponseFromJSON(jsonValue));
  }

  /**
   * Your companion pets in Crossly World: every pet, whether it is yours, how to earn it, and the one walking with you. Earned through quests and reputation, never sold.
   */
  async getBuyerHomePet(initOverrides?: RequestInit): Promise<GetBuyerHomePetResponse> {
    const response = await this.getBuyerHomePetRaw(initOverrides);
    return await response.value();
  }

  /**
   * What you could place in your home: your items and delivered furniture.
   */
  async getBuyerHomePlaceableRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerHomePlaceableResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home/placeable`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerHomePlaceableResponseFromJSON(jsonValue));
  }

  /**
   * What you could place in your home: your items and delivered furniture.
   */
  async getBuyerHomePlaceable(initOverrides?: RequestInit): Promise<GetBuyerHomePlaceableResponse> {
    const response = await this.getBuyerHomePlaceableRaw(initOverrides);
    return await response.value();
  }

  /**
   * The sourced footprint your secondhand purchases avoided.
   */
  async getBuyerImpactRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerImpactResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/impact`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerImpactResponseFromJSON(jsonValue));
  }

  /**
   * The sourced footprint your secondhand purchases avoided.
   */
  async getBuyerImpact(initOverrides?: RequestInit): Promise<GetBuyerImpactResponse> {
    const response = await this.getBuyerImpactRaw(initOverrides);
    return await response.value();
  }

  /**
   * One layaway and its schedule.
   */
  async getBuyerLayawayRaw(requestParameters: GetBuyerLayawayRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerLayawayResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerLayaway.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/layaways/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerLayawayResponseFromJSON(jsonValue));
  }

  /**
   * One layaway and its schedule.
   */
  async getBuyerLayaway(requestParameters: GetBuyerLayawayRequest, initOverrides?: RequestInit): Promise<BuyerLayawayResponse> {
    const response = await this.getBuyerLayawayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A spoken summary of a listing (accessibility): the text, built only from the listing’s own fields and the seller’s description, and the recording of it when one exists.
   */
  async getBuyerListingAudioSummaryRaw(requestParameters: GetBuyerListingAudioSummaryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingAudioSummaryResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingAudioSummary.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/audio-summary`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingAudioSummaryResponseFromJSON(jsonValue));
  }

  /**
   * A spoken summary of a listing (accessibility): the text, built only from the listing’s own fields and the seller’s description, and the recording of it when one exists.
   */
  async getBuyerListingAudioSummary(requestParameters: GetBuyerListingAudioSummaryRequest, initOverrides?: RequestInit): Promise<GetBuyerListingAudioSummaryResponse> {
    const response = await this.getBuyerListingAudioSummaryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Frequently bought together / complete the look.
   */
  async getBuyerListingBoughtTogetherRaw(requestParameters: GetBuyerListingBoughtTogetherRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingBoughtTogetherResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingBoughtTogether.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/bought-together`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingBoughtTogetherResponseFromJSON(jsonValue));
  }

  /**
   * Frequently bought together / complete the look.
   */
  async getBuyerListingBoughtTogether(requestParameters: GetBuyerListingBoughtTogetherRequest, initOverrides?: RequestInit): Promise<GetBuyerListingBoughtTogetherResponse> {
    const response = await this.getBuyerListingBoughtTogetherRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The card break this listing sells spots in, if any; the seed is revealed after the draw.
   */
  async getBuyerListingBreakRaw(requestParameters: GetBuyerListingBreakRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingBreakResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingBreak.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/break`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingBreakResponseFromJSON(jsonValue));
  }

  /**
   * The card break this listing sells spots in, if any; the seed is revealed after the draw.
   */
  async getBuyerListingBreak(requestParameters: GetBuyerListingBreakRequest, initOverrides?: RequestInit): Promise<GetBuyerListingBreakResponse> {
    const response = await this.getBuyerListingBreakRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A graded listing’s cert, checked with the grader: the seller’s claim (grader, grade, cert number), status (verified, mismatch, not_found, or unchecked where the grader has no lookup), population and how many graded higher where the grader publishes them, and the grader’s own cert page.
   */
  async getBuyerListingCertRaw(requestParameters: GetBuyerListingCertRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingCertResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingCert.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/cert`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingCertResponseFromJSON(jsonValue));
  }

  /**
   * A graded listing’s cert, checked with the grader: the seller’s claim (grader, grade, cert number), status (verified, mismatch, not_found, or unchecked where the grader has no lookup), population and how many graded higher where the grader publishes them, and the grader’s own cert page.
   */
  async getBuyerListingCert(requestParameters: GetBuyerListingCertRequest, initOverrides?: RequestInit): Promise<GetBuyerListingCertResponse> {
    const response = await this.getBuyerListingCertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A listing’s flat measurements, compared with your saved reference garments.
   */
  async getBuyerListingFitRaw(requestParameters: GetBuyerListingFitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingFitResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingFit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/fit`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingFitResponseFromJSON(jsonValue));
  }

  /**
   * A listing’s flat measurements, compared with your saved reference garments.
   */
  async getBuyerListingFit(requestParameters: GetBuyerListingFitRequest, initOverrides?: RequestInit): Promise<GetBuyerListingFitResponse> {
    const response = await this.getBuyerListingFitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The group buy open on this listing, if any.
   */
  async getBuyerListingGroupBuyRaw(requestParameters: GetBuyerListingGroupBuyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingGroupBuyResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingGroupBuy.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/group-buy`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingGroupBuyResponseFromJSON(jsonValue));
  }

  /**
   * The group buy open on this listing, if any.
   */
  async getBuyerListingGroupBuy(requestParameters: GetBuyerListingGroupBuyRequest, initOverrides?: RequestInit): Promise<GetBuyerListingGroupBuyResponse> {
    const response = await this.getBuyerListingGroupBuyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The sourced footprint of making a new equivalent; null when no published figure applies.
   */
  async getBuyerListingImpactRaw(requestParameters: GetBuyerListingImpactRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingImpactResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingImpact.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/impact`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingImpactResponseFromJSON(jsonValue));
  }

  /**
   * The sourced footprint of making a new equivalent; null when no published figure applies.
   */
  async getBuyerListingImpact(requestParameters: GetBuyerListingImpactRequest, initOverrides?: RequestInit): Promise<GetBuyerListingImpactResponse> {
    const response = await this.getBuyerListingImpactRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What the same brand and category resold for on Crossly, and the buyback offer when enabled.
   */
  async getBuyerListingResaleValueRaw(requestParameters: GetBuyerListingResaleValueRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingResaleValueResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingResaleValue.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/resale-value`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingResaleValueResponseFromJSON(jsonValue));
  }

  /**
   * What the same brand and category resold for on Crossly, and the buyback offer when enabled.
   */
  async getBuyerListingResaleValue(requestParameters: GetBuyerListingResaleValueRequest, initOverrides?: RequestInit): Promise<GetBuyerListingResaleValueResponse> {
    const response = await this.getBuyerListingResaleValueRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The subscribe & save discount and intervals on a listing; null when the seller has none.
   */
  async getBuyerListingSubscribeOfferRaw(requestParameters: GetBuyerListingSubscribeOfferRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingSubscribeOfferResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingSubscribeOffer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/subscribe-offer`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingSubscribeOfferResponseFromJSON(jsonValue));
  }

  /**
   * The subscribe & save discount and intervals on a listing; null when the seller has none.
   */
  async getBuyerListingSubscribeOffer(requestParameters: GetBuyerListingSubscribeOfferRequest, initOverrides?: RequestInit): Promise<GetBuyerListingSubscribeOfferResponse> {
    const response = await this.getBuyerListingSubscribeOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether an AI try-on is offered for this listing (a wearable with a photo) and whether the image model is configured.
   */
  async getBuyerListingTryOnRaw(requestParameters: GetBuyerListingTryOnRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingTryOnResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingTryOn.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/try-on`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingTryOnResponseFromJSON(jsonValue));
  }

  /**
   * Whether an AI try-on is offered for this listing (a wearable with a photo) and whether the image model is configured.
   */
  async getBuyerListingTryOn(requestParameters: GetBuyerListingTryOnRequest, initOverrides?: RequestInit): Promise<GetBuyerListingTryOnResponse> {
    const response = await this.getBuyerListingTryOnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The auction running on a live stream right now, if any. Bid on it by its `slug` at POST /v1/buyer/auctions/:slug/bids.
   */
  async getBuyerLiveStreamAuctionRaw(requestParameters: GetBuyerLiveStreamAuctionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerLiveStreamAuctionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerLiveStreamAuction.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/live-streams/{id}/auction`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerLiveStreamAuctionResponseFromJSON(jsonValue));
  }

  /**
   * The auction running on a live stream right now, if any. Bid on it by its `slug` at POST /v1/buyer/auctions/:slug/bids.
   */
  async getBuyerLiveStreamAuction(requestParameters: GetBuyerLiveStreamAuctionRequest, initOverrides?: RequestInit): Promise<GetBuyerLiveStreamAuctionResponse> {
    const response = await this.getBuyerLiveStreamAuctionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A club’s rewards shelf: what each reward costs in points, whether you can redeem it (and why not), stock left, and what you already redeemed.
   */
  async getBuyerLoyaltyRewardRaw(requestParameters: GetBuyerLoyaltyRewardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerLoyaltyRewardResponse>> {
    if (requestParameters.clubId === null || requestParameters.clubId === undefined) {
      throw new runtime.RequiredError('clubId','Required parameter requestParameters.clubId was null or undefined when calling getBuyerLoyaltyReward.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/loyalty/{clubId}/rewards`.replace(`{${"clubId"}}`, encodeURIComponent(String(requestParameters.clubId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerLoyaltyRewardResponseFromJSON(jsonValue));
  }

  /**
   * A club’s rewards shelf: what each reward costs in points, whether you can redeem it (and why not), stock left, and what you already redeemed.
   */
  async getBuyerLoyaltyReward(requestParameters: GetBuyerLoyaltyRewardRequest, initOverrides?: RequestInit): Promise<GetBuyerLoyaltyRewardResponse> {
    const response = await this.getBuyerLoyaltyRewardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Before you bid or buy: whether the lowest ask is vault stock (keep it vaulted, or pay fastShipCents to rush it), and the grading runs a raw card can go straight to (pass gradeWith on the bid).
   */
  async getBuyerMarketPurchaseOptionRaw(requestParameters: GetBuyerMarketPurchaseOptionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerMarketPurchaseOptionResponse>> {
    if (requestParameters.variantId === null || requestParameters.variantId === undefined) {
      throw new runtime.RequiredError('variantId','Required parameter requestParameters.variantId was null or undefined when calling getBuyerMarketPurchaseOption.');
    }

    const queryParameters: any = {};

    if (requestParameters.variantId !== undefined) {
      queryParameters['variantId'] = requestParameters.variantId;
    }

    if (requestParameters.condition !== undefined) {
      queryParameters['condition'] = requestParameters.condition;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/market/purchase-options`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerMarketPurchaseOptionResponseFromJSON(jsonValue));
  }

  /**
   * Before you bid or buy: whether the lowest ask is vault stock (keep it vaulted, or pay fastShipCents to rush it), and the grading runs a raw card can go straight to (pass gradeWith on the bid).
   */
  async getBuyerMarketPurchaseOption(requestParameters: GetBuyerMarketPurchaseOptionRequest, initOverrides?: RequestInit): Promise<GetBuyerMarketPurchaseOptionResponse> {
    const response = await this.getBuyerMarketPurchaseOptionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `inr.eligible` says whether an item-not-received case can be opened; when it cannot, `inr.reason` says why and `inr.opensAt` when it will. The same rules the order page and the action routes enforce.
   * What you can do with one order right now — cancel, confirm receipt, report not received, leave feedback.
   */
  async getBuyerOrderEligibilityRaw(requestParameters: GetBuyerOrderEligibilityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerOrderEligibilityResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerOrderEligibility.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders/{id}/eligibility`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerOrderEligibilityResponseFromJSON(jsonValue));
  }

  /**
   * `inr.eligible` says whether an item-not-received case can be opened; when it cannot, `inr.reason` says why and `inr.opensAt` when it will. The same rules the order page and the action routes enforce.
   * What you can do with one order right now — cancel, confirm receipt, report not received, leave feedback.
   */
  async getBuyerOrderEligibility(requestParameters: GetBuyerOrderEligibilityRequest, initOverrides?: RequestInit): Promise<GetBuyerOrderEligibilityResponse> {
    const response = await this.getBuyerOrderEligibilityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The same CSV the shop downloads, returned as a string in `data.csv` so a program or agent can read it without a file download. Money columns are dollars, as a spreadsheet expects.
   * Your order history as CSV text (up to 5,000 orders).
   */
  async getBuyerOrderExportRaw(requestParameters: GetBuyerOrderExportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerOrderExportResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders/export`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerOrderExportResponseFromJSON(jsonValue));
  }

  /**
   * The same CSV the shop downloads, returned as a string in `data.csv` so a program or agent can read it without a file download. Money columns are dollars, as a spreadsheet expects.
   * Your order history as CSV text (up to 5,000 orders).
   */
  async getBuyerOrderExport(requestParameters: GetBuyerOrderExportRequest = {}, initOverrides?: RequestInit): Promise<GetBuyerOrderExportResponse> {
    const response = await this.getBuyerOrderExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Price protection on one order: if the item gets cheaper before `until`, the difference is credited to your Bucks automatically. `creditedCents` is what it has paid so far.
   */
  async getBuyerOrderPriceProtectionRaw(requestParameters: GetBuyerOrderPriceProtectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerOrderPriceProtectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerOrderPriceProtection.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders/{id}/price-protection`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerOrderPriceProtectionResponseFromJSON(jsonValue));
  }

  /**
   * Price protection on one order: if the item gets cheaper before `until`, the difference is credited to your Bucks automatically. `creditedCents` is what it has paid so far.
   */
  async getBuyerOrderPriceProtection(requestParameters: GetBuyerOrderPriceProtectionRequest, initOverrides?: RequestInit): Promise<GetBuyerOrderPriceProtectionResponse> {
    const response = await this.getBuyerOrderPriceProtectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One pack: tiers and odds, items left, expected value, the chase items still in it.
   */
  async getBuyerPackRaw(requestParameters: GetBuyerPackRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPackResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerPack.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/packs/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPackResponseFromJSON(jsonValue));
  }

  /**
   * One pack: tiers and odds, items left, expected value, the chase items still in it.
   */
  async getBuyerPack(requestParameters: GetBuyerPackRequest, initOverrides?: RequestInit): Promise<GetBuyerPackResponse> {
    const response = await this.getBuyerPackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your provably-fair seeds: the active server-seed commitment (sha256), your client seed and nonce, and every retired seed in full so past openings can be re-run.
   */
  async getBuyerPackFairnessRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPackFairnessResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/packs/fairness`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPackFairnessResponseFromJSON(jsonValue));
  }

  /**
   * Your provably-fair seeds: the active server-seed commitment (sha256), your client seed and nonce, and every retired seed in full so past openings can be re-run.
   */
  async getBuyerPackFairness(initOverrides?: RequestInit): Promise<GetBuyerPackFairnessResponse> {
    const response = await this.getBuyerPackFairnessRaw(initOverrides);
    return await response.value();
  }

  /**
   * One shopping party.
   */
  async getBuyerPartyRaw(requestParameters: GetBuyerPartyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPartyResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerParty.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/parties/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPartyResponseFromJSON(jsonValue));
  }

  /**
   * One shopping party.
   */
  async getBuyerParty(requestParameters: GetBuyerPartyRequest, initOverrides?: RequestInit): Promise<GetBuyerPartyResponse> {
    const response = await this.getBuyerPartyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a product passport tag opens: the item, the verify verdict (registered, tag bound, tag matches with ?uid=, authenticated, graded, in its owner’s hands), how many owners and since when — never who or for how much.
   */
  async getBuyerPassportRaw(requestParameters: GetBuyerPassportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPassportResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling getBuyerPassport.');
    }

    const queryParameters: any = {};

    if (requestParameters.uid !== undefined) {
      queryParameters['uid'] = requestParameters.uid;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/passports/{code}`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPassportResponseFromJSON(jsonValue));
  }

  /**
   * What a product passport tag opens: the item, the verify verdict (registered, tag bound, tag matches with ?uid=, authenticated, graded, in its owner’s hands), how many owners and since when — never who or for how much.
   */
  async getBuyerPassport(requestParameters: GetBuyerPassportRequest, initOverrides?: RequestInit): Promise<GetBuyerPassportResponse> {
    const response = await this.getBuyerPassportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Derived, never declared — there is no preferences form anywhere. `matchRate` is the share of this person\'s searches Crossly could answer; a low number is an inventory problem, not a personalisation one, which is why it is here.
   * The shopping profile derived from that activity.
   */
  async getBuyerPreferenceRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPreferenceResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/preferences`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPreferenceResponseFromJSON(jsonValue));
  }

  /**
   * Derived, never declared — there is no preferences form anywhere. `matchRate` is the share of this person\'s searches Crossly could answer; a low number is an inventory problem, not a personalisation one, which is why it is here.
   * The shopping profile derived from that activity.
   */
  async getBuyerPreference(initOverrides?: RequestInit): Promise<GetBuyerPreferenceResponse> {
    const response = await this.getBuyerPreferenceRaw(initOverrides);
    return await response.value();
  }

  /**
   * What matching items actually sold for on Crossly: median, quartiles, by month, and recent sales. Needs q, brand or category.
   */
  async getBuyerPriceGuideRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPriceGuideResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/price-guide`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPriceGuideResponseFromJSON(jsonValue));
  }

  /**
   * What matching items actually sold for on Crossly: median, quartiles, by month, and recent sales. Needs q, brand or category.
   */
  async getBuyerPriceGuide(initOverrides?: RequestInit): Promise<GetBuyerPriceGuideResponse> {
    const response = await this.getBuyerPriceGuideRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly shopping profile — name, email, saved address, Bucks balance.
   */
  async getBuyerProfileRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerProfileResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/profile`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerProfileResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly shopping profile — name, email, saved address, Bucks balance.
   */
  async getBuyerProfile(initOverrides?: RequestInit): Promise<GetBuyerProfileResponse> {
    const response = await this.getBuyerProfileRaw(initOverrides);
    return await response.value();
  }

  /**
   * Where a purchase is going when not to your door: the pickup point (with its release code) or its ship-together consolidation.
   */
  async getBuyerPurchaseDeliveryRaw(requestParameters: GetBuyerPurchaseDeliveryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPurchaseDeliveryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerPurchaseDelivery.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/purchases/{id}/delivery`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPurchaseDeliveryResponseFromJSON(jsonValue));
  }

  /**
   * Where a purchase is going when not to your door: the pickup point (with its release code) or its ship-together consolidation.
   */
  async getBuyerPurchaseDelivery(requestParameters: GetBuyerPurchaseDeliveryRequest, initOverrides?: RequestInit): Promise<GetBuyerPurchaseDeliveryResponse> {
    const response = await this.getBuyerPurchaseDeliveryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The live show a purchase was bought in, with the offset (seconds) into its replay where it sold. null when it was not bought in a show.
   */
  async getBuyerPurchaseLiveMomentRaw(requestParameters: GetBuyerPurchaseLiveMomentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPurchaseLiveMomentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerPurchaseLiveMoment.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/purchases/{id}/live-moment`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPurchaseLiveMomentResponseFromJSON(jsonValue));
  }

  /**
   * The live show a purchase was bought in, with the offset (seconds) into its replay where it sold. null when it was not bought in a show.
   */
  async getBuyerPurchaseLiveMoment(requestParameters: GetBuyerPurchaseLiveMomentRequest, initOverrides?: RequestInit): Promise<GetBuyerPurchaseLiveMomentResponse> {
    const response = await this.getBuyerPurchaseLiveMomentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a return would refund for each reason, by when, and any return already open.
   */
  async getBuyerPurchaseReturnRaw(requestParameters: GetBuyerPurchaseReturnRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPurchaseReturnResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerPurchaseReturn.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/purchases/{id}/return`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPurchaseReturnResponseFromJSON(jsonValue));
  }

  /**
   * What a return would refund for each reason, by when, and any return already open.
   */
  async getBuyerPurchaseReturn(requestParameters: GetBuyerPurchaseReturnRequest, initOverrides?: RequestInit): Promise<GetBuyerPurchaseReturnResponse> {
    const response = await this.getBuyerPurchaseReturnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your owner story on a purchase, passed on to the next owner if you resell it.
   */
  async getBuyerPurchaseStoryRaw(requestParameters: GetBuyerPurchaseStoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerPurchaseStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerPurchaseStory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/purchases/{id}/story`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerPurchaseStoryResponseFromJSON(jsonValue));
  }

  /**
   * Your owner story on a purchase, passed on to the next owner if you resell it.
   */
  async getBuyerPurchaseStory(requestParameters: GetBuyerPurchaseStoryRequest, initOverrides?: RequestInit): Promise<GetBuyerPurchaseStoryResponse> {
    const response = await this.getBuyerPurchaseStoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your registries: items with how many are wanted and bought.
   */
  async getBuyerRegistryRaw(requestParameters: GetBuyerRegistryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerRegistryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerRegistry.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerRegistryResponseFromJSON(jsonValue));
  }

  /**
   * One of your registries: items with how many are wanted and bought.
   */
  async getBuyerRegistry(requestParameters: GetBuyerRegistryRequest, initOverrides?: RequestInit): Promise<BuyerRegistryResponse> {
    const response = await this.getBuyerRegistryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A registry as a guest sees it: items, how many are still wanted, and whether it can ship. Never the address.
   */
  async getBuyerRegistryByTokenRaw(requestParameters: GetBuyerRegistryByTokenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerRegistryResponse>> {
    if (requestParameters.token === null || requestParameters.token === undefined) {
      throw new runtime.RequiredError('token','Required parameter requestParameters.token was null or undefined when calling getBuyerRegistryByToken.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registry/{token}`.replace(`{${"token"}}`, encodeURIComponent(String(requestParameters.token))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerRegistryResponseFromJSON(jsonValue));
  }

  /**
   * A registry as a guest sees it: items, how many are still wanted, and whether it can ship. Never the address.
   */
  async getBuyerRegistryByToken(requestParameters: GetBuyerRegistryByTokenRequest, initOverrides?: RequestInit): Promise<BuyerRegistryResponse> {
    const response = await this.getBuyerRegistryByTokenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your rentals: timeline, payments, the return label, extension and buy-out terms.
   */
  async getBuyerRentalRaw(requestParameters: GetBuyerRentalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerRentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerRental.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerRentalResponseFromJSON(jsonValue));
  }

  /**
   * One of your rentals: timeline, payments, the return label, extension and buy-out terms.
   */
  async getBuyerRental(requestParameters: GetBuyerRentalRequest, initOverrides?: RequestInit): Promise<GetBuyerRentalResponse> {
    const response = await this.getBuyerRentalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Can you rent right now: ID-verified (a photo ID and a matching selfie, once), the verified name rentals ship to, and your standing (one rental at a time until your first comes back; none after one that never did).
   */
  async getBuyerRentalEligibilityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerRentalEligibilityResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals/eligibility`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerRentalEligibilityResponseFromJSON(jsonValue));
  }

  /**
   * Can you rent right now: ID-verified (a photo ID and a matching selfie, once), the verified name rentals ship to, and your standing (one rental at a time until your first comes back; none after one that never did).
   */
  async getBuyerRentalEligibility(initOverrides?: RequestInit): Promise<GetBuyerRentalEligibilityResponse> {
    const response = await this.getBuyerRentalEligibilityRaw(initOverrides);
    return await response.value();
  }

  /**
   * A seller’s loyalty club: its tiers (spend threshold, discount, perks) and your standing. null when the seller has none.
   */
  async getBuyerSellerClubRaw(requestParameters: GetBuyerSellerClubRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerSellerClubResponse>> {
    if (requestParameters.sellerUserId === null || requestParameters.sellerUserId === undefined) {
      throw new runtime.RequiredError('sellerUserId','Required parameter requestParameters.sellerUserId was null or undefined when calling getBuyerSellerClub.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{sellerUserId}/club`.replace(`{${"sellerUserId"}}`, encodeURIComponent(String(requestParameters.sellerUserId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerSellerClubResponseFromJSON(jsonValue));
  }

  /**
   * A seller’s loyalty club: its tiers (spend threshold, discount, perks) and your standing. null when the seller has none.
   */
  async getBuyerSellerClub(requestParameters: GetBuyerSellerClubRequest, initOverrides?: RequestInit): Promise<GetBuyerSellerClubResponse> {
    const response = await this.getBuyerSellerClubRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A seller’s loyalty club with its typed perks per tier, its join mode (automatic, opt-in, invite-only) and your standing. null when they run none.
   */
  async getBuyerSellerLoyaltyRaw(requestParameters: GetBuyerSellerLoyaltyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerSellerLoyaltyResponse>> {
    if (requestParameters.sellerUserId === null || requestParameters.sellerUserId === undefined) {
      throw new runtime.RequiredError('sellerUserId','Required parameter requestParameters.sellerUserId was null or undefined when calling getBuyerSellerLoyalty.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{sellerUserId}/loyalty`.replace(`{${"sellerUserId"}}`, encodeURIComponent(String(requestParameters.sellerUserId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerSellerLoyaltyResponseFromJSON(jsonValue));
  }

  /**
   * A seller’s loyalty club with its typed perks per tier, its join mode (automatic, opt-in, invite-only) and your standing. null when they run none.
   */
  async getBuyerSellerLoyalty(requestParameters: GetBuyerSellerLoyaltyRequest, initOverrides?: RequestInit): Promise<GetBuyerSellerLoyaltyResponse> {
    const response = await this.getBuyerSellerLoyaltyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Seller at a glance: member since, completed sales, independent rating, typical handling time, dispute rate, trust tier, badges — and the plain sentences the profile shows.
   */
  async getBuyerSellerTrustRaw(requestParameters: GetBuyerSellerTrustRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerSellerTrustResponse>> {
    if (requestParameters.username === null || requestParameters.username === undefined) {
      throw new runtime.RequiredError('username','Required parameter requestParameters.username was null or undefined when calling getBuyerSellerTrust.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/sellers/{username}/trust`.replace(`{${"username"}}`, encodeURIComponent(String(requestParameters.username))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerSellerTrustResponseFromJSON(jsonValue));
  }

  /**
   * Seller at a glance: member since, completed sales, independent rating, typical handling time, dispute rate, trust tier, badges — and the plain sentences the profile shows.
   */
  async getBuyerSellerTrust(requestParameters: GetBuyerSellerTrustRequest, initOverrides?: RequestInit): Promise<GetBuyerSellerTrustResponse> {
    const response = await this.getBuyerSellerTrustRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A shop-together room: members, the board with votes, and chat.
   */
  async getBuyerTogetherRaw(requestParameters: GetBuyerTogetherRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerTogetherResponse>> {
    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling getBuyerTogether.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together/{code}`.replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerTogetherResponseFromJSON(jsonValue));
  }

  /**
   * A shop-together room: members, the board with votes, and chat.
   */
  async getBuyerTogether(requestParameters: GetBuyerTogetherRequest, initOverrides?: RequestInit): Promise<GetBuyerTogetherResponse> {
    const response = await this.getBuyerTogetherRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Vault Markets value by day at the marks (oldest first, today live) over `days` (default 90), and today’s change against yesterday’s close.
   */
  async getBuyerVaultMarketHistoryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketHistoryResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/history`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketHistoryResponseFromJSON(jsonValue));
  }

  /**
   * Your Vault Markets value by day at the marks (oldest first, today live) over `days` (default 90), and today’s change against yesterday’s close.
   */
  async getBuyerVaultMarketHistory(initOverrides?: RequestInit): Promise<GetBuyerVaultMarketHistoryResponse> {
    const response = await this.getBuyerVaultMarketHistoryRaw(initOverrides);
    return await response.value();
  }

  /**
   * One index with its published daily closes (oldest first, `days` default 365) and its level now.
   */
  async getBuyerVaultMarketIndexRaw(requestParameters: GetBuyerVaultMarketIndexRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketIndexResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerVaultMarketIndex.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/indexes/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketIndexResponseFromJSON(jsonValue));
  }

  /**
   * One index with its published daily closes (oldest first, `days` default 365) and its level now.
   */
  async getBuyerVaultMarketIndex(requestParameters: GetBuyerVaultMarketIndexRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketIndexResponse> {
    const response = await this.getBuyerVaultMarketIndexRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Instant Exit quote for one vault unit you hold, and whether it can be sold now.
   */
  async getBuyerVaultMarketInstantExitRaw(requestParameters: GetBuyerVaultMarketInstantExitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketInstantExitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketInstantExit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/instant-exit/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketInstantExitResponseFromJSON(jsonValue));
  }

  /**
   * The Instant Exit quote for one vault unit you hold, and whether it can be sold now.
   */
  async getBuyerVaultMarketInstantExit(requestParameters: GetBuyerVaultMarketInstantExitRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketInstantExitResponse> {
    const response = await this.getBuyerVaultMarketInstantExitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Options analytics on an underlying: vol surface and smile, IV rank and percentile, open interest and volume by strike and expiry, put/call ratios, expected move and historical vol. Derived, display only. Read only.
   */
  async getBuyerVaultMarketOptionAnalyticRaw(requestParameters: GetBuyerVaultMarketOptionAnalyticRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketOptionAnalyticResponse>> {
    if (requestParameters.underlying === null || requestParameters.underlying === undefined) {
      throw new runtime.RequiredError('underlying','Required parameter requestParameters.underlying was null or undefined when calling getBuyerVaultMarketOptionAnalytic.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/analytics/{underlying}`.replace(`{${"underlying"}}`, encodeURIComponent(String(requestParameters.underlying))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketOptionAnalyticResponseFromJSON(jsonValue));
  }

  /**
   * Options analytics on an underlying: vol surface and smile, IV rank and percentile, open interest and volume by strike and expiry, put/call ratios, expected move and historical vol. Derived, display only. Read only.
   */
  async getBuyerVaultMarketOptionAnalytic(requestParameters: GetBuyerVaultMarketOptionAnalyticRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketOptionAnalyticResponse> {
    const response = await this.getBuyerVaultMarketOptionAnalyticRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The option chain for an underlying (index slug or book key): expiries, and for one expiry each strike’s call and put with bid / ask, last, open interest, theoretical price, implied vol (display only) and Greeks. Prices are cents per contract.
   */
  async getBuyerVaultMarketOptionChainRaw(requestParameters: GetBuyerVaultMarketOptionChainRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketOptionChainResponse>> {
    if (requestParameters.underlying === null || requestParameters.underlying === undefined) {
      throw new runtime.RequiredError('underlying','Required parameter requestParameters.underlying was null or undefined when calling getBuyerVaultMarketOptionChain.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/chain/{underlying}`.replace(`{${"underlying"}}`, encodeURIComponent(String(requestParameters.underlying))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketOptionChainResponseFromJSON(jsonValue));
  }

  /**
   * The option chain for an underlying (index slug or book key): expiries, and for one expiry each strike’s call and put with bid / ask, last, open interest, theoretical price, implied vol (display only) and Greeks. Prices are cents per contract.
   */
  async getBuyerVaultMarketOptionChain(requestParameters: GetBuyerVaultMarketOptionChainRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketOptionChainResponse> {
    const response = await this.getBuyerVaultMarketOptionChainRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The at-the-money implied vol on an underlying’s nearest expiry, for display: derived from the options book, quality C, never a mark.
   */
  async getBuyerVaultMarketOptionIvRaw(requestParameters: GetBuyerVaultMarketOptionIvRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketOptionIvResponse>> {
    if (requestParameters.underlying === null || requestParameters.underlying === undefined) {
      throw new runtime.RequiredError('underlying','Required parameter requestParameters.underlying was null or undefined when calling getBuyerVaultMarketOptionIv.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/iv/{underlying}`.replace(`{${"underlying"}}`, encodeURIComponent(String(requestParameters.underlying))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketOptionIvResponseFromJSON(jsonValue));
  }

  /**
   * The at-the-money implied vol on an underlying’s nearest expiry, for display: derived from the options book, quality C, never a mark.
   */
  async getBuyerVaultMarketOptionIv(requestParameters: GetBuyerVaultMarketOptionIvRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketOptionIvResponse> {
    const response = await this.getBuyerVaultMarketOptionIvRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your fractional options positions with their marks, P&L and Greeks (open by default; `status` all for closed and settled too). Read only.
   */
  async getBuyerVaultMarketOptionPositionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketOptionPositionResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/positions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketOptionPositionResponseFromJSON(jsonValue));
  }

  /**
   * Your fractional options positions with their marks, P&L and Greeks (open by default; `status` all for closed and settled too). Read only.
   */
  async getBuyerVaultMarketOptionPosition(initOverrides?: RequestInit): Promise<GetBuyerVaultMarketOptionPositionResponse> {
    const response = await this.getBuyerVaultMarketOptionPositionRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your options portfolio Greeks, a scenario\'s P&L (`priceShift`, `volShift`, `daysForward`) and the beta-weighted delta against an index. Read only.
   */
  async getBuyerVaultMarketOptionRiskRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketOptionRiskResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/risk`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketOptionRiskResponseFromJSON(jsonValue));
  }

  /**
   * Your options portfolio Greeks, a scenario\'s P&L (`priceShift`, `volShift`, `daysForward`) and the beta-weighted delta against an index. Read only.
   */
  async getBuyerVaultMarketOptionRisk(initOverrides?: RequestInit): Promise<GetBuyerVaultMarketOptionRiskResponse> {
    const response = await this.getBuyerVaultMarketOptionRiskRaw(initOverrides);
    return await response.value();
  }

  /**
   * The busiest open prediction markets and their odds (the Trading Floor board). Anonymous.
   */
  async getBuyerVaultMarketPredictionBoardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketPredictionBoardResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/board`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketPredictionBoardResponseFromJSON(jsonValue));
  }

  /**
   * The busiest open prediction markets and their odds (the Trading Floor board). Anonymous.
   */
  async getBuyerVaultMarketPredictionBoard(initOverrides?: RequestInit): Promise<GetBuyerVaultMarketPredictionBoardResponse> {
    const response = await this.getBuyerVaultMarketPredictionBoardRaw(initOverrides);
    return await response.value();
  }

  /**
   * One expiry’s markets with your holdings in each and their real worst and best case across them.
   */
  async getBuyerVaultMarketPredictionEventRaw(requestParameters: GetBuyerVaultMarketPredictionEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketPredictionEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketPredictionEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/events/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketPredictionEventResponseFromJSON(jsonValue));
  }

  /**
   * One expiry’s markets with your holdings in each and their real worst and best case across them.
   */
  async getBuyerVaultMarketPredictionEvent(requestParameters: GetBuyerVaultMarketPredictionEventRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketPredictionEventResponse> {
    const response = await this.getBuyerVaultMarketPredictionEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Opt-in forecaster leaderboards (`period` week | month | all; `metric` pnl | accuracy | brier; `venue` live | paper).
   */
  async getBuyerVaultMarketPredictionLeaderboardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketPredictionLeaderboardResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/leaderboard`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketPredictionLeaderboardResponseFromJSON(jsonValue));
  }

  /**
   * Opt-in forecaster leaderboards (`period` week | month | all; `metric` pnl | accuracy | brier; `venue` live | paper).
   */
  async getBuyerVaultMarketPredictionLeaderboard(initOverrides?: RequestInit): Promise<GetBuyerVaultMarketPredictionLeaderboardResponse> {
    const response = await this.getBuyerVaultMarketPredictionLeaderboardRaw(initOverrides);
    return await response.value();
  }

  /**
   * One prediction market: terms, the Yes ladder (live and practice), recent trades, settlement history and the series rules with their hash.
   */
  async getBuyerVaultMarketPredictionMarketRaw(requestParameters: GetBuyerVaultMarketPredictionMarketRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketPredictionMarketResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketPredictionMarket.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/markets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketPredictionMarketResponseFromJSON(jsonValue));
  }

  /**
   * One prediction market: terms, the Yes ladder (live and practice), recent trades, settlement history and the series rules with their hash.
   */
  async getBuyerVaultMarketPredictionMarket(requestParameters: GetBuyerVaultMarketPredictionMarketRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketPredictionMarketResponse> {
    const response = await this.getBuyerVaultMarketPredictionMarketRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A prediction market’s probability over time (display only, never a mark), candles on the Yes price, volume and open interest (`range` 1d, 1w, 1m, all; `venue` live or paper).
   */
  async getBuyerVaultMarketPredictionMarketHistoryRaw(requestParameters: GetBuyerVaultMarketPredictionMarketHistoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketPredictionMarketHistoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketPredictionMarketHistory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/markets/{id}/history`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketPredictionMarketHistoryResponseFromJSON(jsonValue));
  }

  /**
   * A prediction market’s probability over time (display only, never a mark), candles on the Yes price, volume and open interest (`range` 1d, 1w, 1m, all; `venue` live or paper).
   */
  async getBuyerVaultMarketPredictionMarketHistory(requestParameters: GetBuyerVaultMarketPredictionMarketHistoryRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketPredictionMarketHistoryResponse> {
    const response = await this.getBuyerVaultMarketPredictionMarketHistoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Vault Shares: shares and percent of each item, cost, implied value at the last share price (display only, never a mark), subscriptions and payouts.
   */
  async getBuyerVaultMarketShareRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketShareResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketShareResponseFromJSON(jsonValue));
  }

  /**
   * Your Vault Shares: shares and percent of each item, cost, implied value at the last share price (display only, never a mark), subscriptions and payouts.
   */
  async getBuyerVaultMarketShare(initOverrides?: RequestInit): Promise<GetBuyerVaultMarketShareResponse> {
    const response = await this.getBuyerVaultMarketShareRaw(initOverrides);
    return await response.value();
  }

  /**
   * One theme basket: its series, weights and prices, and your holdings against them.
   */
  async getBuyerVaultMarketShareBasketRaw(requestParameters: GetBuyerVaultMarketShareBasketRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketShareBasketResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketShareBasket.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/baskets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketShareBasketResponseFromJSON(jsonValue));
  }

  /**
   * One theme basket: its series, weights and prices, and your holdings against them.
   */
  async getBuyerVaultMarketShareBasket(requestParameters: GetBuyerVaultMarketShareBasketRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketShareBasketResponse> {
    const response = await this.getBuyerVaultMarketShareBasketRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One Vault Shares series: the offering, the share book, the latest fills, holders as percentages (nobody named) and buyouts.
   */
  async getBuyerVaultMarketShareSeryRaw(requestParameters: GetBuyerVaultMarketShareSeryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketShareSeryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketShareSery.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/series/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketShareSeryResponseFromJSON(jsonValue));
  }

  /**
   * One Vault Shares series: the offering, the share book, the latest fills, holders as percentages (nobody named) and buyouts.
   */
  async getBuyerVaultMarketShareSery(requestParameters: GetBuyerVaultMarketShareSeryRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketShareSeryResponse> {
    const response = await this.getBuyerVaultMarketShareSeryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Vault Shares series’ full price history (candles), the offering price and the appraisal history. Display only, never a mark.
   */
  async getBuyerVaultMarketShareSeryHistoryRaw(requestParameters: GetBuyerVaultMarketShareSeryHistoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketShareSeryHistoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketShareSeryHistory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/series/{id}/history`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketShareSeryHistoryResponseFromJSON(jsonValue));
  }

  /**
   * A Vault Shares series’ full price history (candles), the offering price and the appraisal history. Display only, never a mark.
   */
  async getBuyerVaultMarketShareSeryHistory(requestParameters: GetBuyerVaultMarketShareSeryHistoryRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketShareSeryHistoryResponse> {
    const response = await this.getBuyerVaultMarketShareSeryHistoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your holder perks on a series: badge, visit links, viewing days and your bookings.
   */
  async getBuyerVaultMarketShareSeryPerkRaw(requestParameters: GetBuyerVaultMarketShareSeryPerkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketShareSeryPerkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerVaultMarketShareSeryPerk.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/series/{id}/perks`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketShareSeryPerkResponseFromJSON(jsonValue));
  }

  /**
   * Your holder perks on a series: badge, visit links, viewing days and your bookings.
   */
  async getBuyerVaultMarketShareSeryPerk(requestParameters: GetBuyerVaultMarketShareSeryPerkRequest, initOverrides?: RequestInit): Promise<GetBuyerVaultMarketShareSeryPerkResponse> {
    const response = await this.getBuyerVaultMarketShareSeryPerkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What your vault is worth now: value at the market prices (marks come only from trades) split into reliable and indicative marks, cost and P&L, today’s change, and an estimate of what the units free to sell would fetch from the bids resting on the book now. Read only.
   */
  async getBuyerVaultMarketWorthRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerVaultMarketWorthResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/worth`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerVaultMarketWorthResponseFromJSON(jsonValue));
  }

  /**
   * What your vault is worth now: value at the market prices (marks come only from trades) split into reliable and indicative marks, cost and P&L, today’s change, and an estimate of what the units free to sell would fetch from the bids resting on the book now. Read only.
   */
  async getBuyerVaultMarketWorth(initOverrides?: RequestInit): Promise<GetBuyerVaultMarketWorthResponse> {
    const response = await this.getBuyerVaultMarketWorthRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your cart grouped per seller: trade terms, the order-minimum progress, every rule the cart breaks (the messages checkout would refuse with), PO reference, quote-locked lines, and the checkout methods, deposit and freight threshold for each group.
   */
  async getBuyerWholesaleCartRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerWholesaleCartResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/cart`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerWholesaleCartResponseFromJSON(jsonValue));
  }

  /**
   * Your cart grouped per seller: trade terms, the order-minimum progress, every rule the cart breaks (the messages checkout would refuse with), PO reference, quote-locked lines, and the checkout methods, deposit and freight threshold for each group.
   */
  async getBuyerWholesaleCart(initOverrides?: RequestInit): Promise<GetBuyerWholesaleCartResponse> {
    const response = await this.getBuyerWholesaleCartRaw(initOverrides);
    return await response.value();
  }

  /**
   * The application form for a store\'s wholesale catalog: the seller\'s requirements (resale certificate and accepted states, tax id, their custom questions) and your business info pre-filled. applicable=false for a catalog you cannot apply to.
   */
  async getBuyerWholesaleCatalogApplyRaw(requestParameters: GetBuyerWholesaleCatalogApplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerWholesaleCatalogApplyResponse>> {
    if (requestParameters.storeSlug === null || requestParameters.storeSlug === undefined) {
      throw new runtime.RequiredError('storeSlug','Required parameter requestParameters.storeSlug was null or undefined when calling getBuyerWholesaleCatalogApply.');
    }

    if (requestParameters.catalogSlug === null || requestParameters.catalogSlug === undefined) {
      throw new runtime.RequiredError('catalogSlug','Required parameter requestParameters.catalogSlug was null or undefined when calling getBuyerWholesaleCatalogApply.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply`.replace(`{${"storeSlug"}}`, encodeURIComponent(String(requestParameters.storeSlug))).replace(`{${"catalogSlug"}}`, encodeURIComponent(String(requestParameters.catalogSlug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerWholesaleCatalogApplyResponseFromJSON(jsonValue));
  }

  /**
   * The application form for a store\'s wholesale catalog: the seller\'s requirements (resale certificate and accepted states, tax id, their custom questions) and your business info pre-filled. applicable=false for a catalog you cannot apply to.
   */
  async getBuyerWholesaleCatalogApply(requestParameters: GetBuyerWholesaleCatalogApplyRequest, initOverrides?: RequestInit): Promise<GetBuyerWholesaleCatalogApplyResponse> {
    const response = await this.getBuyerWholesaleCatalogApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One trade drop open to you: its listings once live (add one to your cart to reserve or buy it), and your reservations in it. 404 for a drop not open to you.
   */
  async getBuyerWholesaleDropRaw(requestParameters: GetBuyerWholesaleDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerWholesaleDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerWholesaleDrop.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerWholesaleDropResponseFromJSON(jsonValue));
  }

  /**
   * One trade drop open to you: its listings once live (add one to your cart to reserve or buy it), and your reservations in it. 404 for a drop not open to you.
   */
  async getBuyerWholesaleDrop(requestParameters: GetBuyerWholesaleDropRequest, initOverrides?: RequestInit): Promise<GetBuyerWholesaleDropResponse> {
    const response = await this.getBuyerWholesaleDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What paying an on-account invoice costs now: balance due, the early-pay discount if still open, the minimum part payment and the methods (card, ach).
   */
  async getBuyerWholesaleInvoicePayQuoteRaw(requestParameters: GetBuyerWholesaleInvoicePayQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerWholesaleInvoicePayQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerWholesaleInvoicePayQuote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/invoices/{id}/pay-quote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerWholesaleInvoicePayQuoteResponseFromJSON(jsonValue));
  }

  /**
   * What paying an on-account invoice costs now: balance due, the early-pay discount if still open, the minimum part payment and the methods (card, ach).
   */
  async getBuyerWholesaleInvoicePayQuote(requestParameters: GetBuyerWholesaleInvoicePayQuoteRequest, initOverrides?: RequestInit): Promise<GetBuyerWholesaleInvoicePayQuoteResponse> {
    const response = await this.getBuyerWholesaleInvoicePayQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One order sheet priced TODAY at its quantities, with stock, trade terms and flags (unavailable, out_of_stock, short_stock, price_hidden, needs_option).
   */
  async getBuyerWholesaleOrderSheetRaw(requestParameters: GetBuyerWholesaleOrderSheetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerWholesaleOrderSheetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerWholesaleOrderSheet.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/order-sheets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerWholesaleOrderSheetResponseFromJSON(jsonValue));
  }

  /**
   * One order sheet priced TODAY at its quantities, with stock, trade terms and flags (unavailable, out_of_stock, short_stock, price_hidden, needs_option).
   */
  async getBuyerWholesaleOrderSheet(requestParameters: GetBuyerWholesaleOrderSheetRequest, initOverrides?: RequestInit): Promise<BuyerWholesaleOrderSheetResponse> {
    const response = await this.getBuyerWholesaleOrderSheetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your quotes with its items, the seller\'s prices and expiry.
   */
  async getBuyerWholesaleQuoteRaw(requestParameters: GetBuyerWholesaleQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerWholesaleQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerWholesaleQuote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/quotes/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerWholesaleQuoteResponseFromJSON(jsonValue));
  }

  /**
   * One of your quotes with its items, the seller\'s prices and expiry.
   */
  async getBuyerWholesaleQuote(requestParameters: GetBuyerWholesaleQuoteRequest, initOverrides?: RequestInit): Promise<BuyerWholesaleQuoteResponse> {
    const response = await this.getBuyerWholesaleQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy again: a past wholesale order (purchase or order id) as order-sheet lines at the same quantities, priced today, out-of-stock flagged.
   */
  async getBuyerWholesaleReorderRaw(requestParameters: GetBuyerWholesaleReorderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerWholesaleReorderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerWholesaleReorder.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/reorder/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerWholesaleReorderResponseFromJSON(jsonValue));
  }

  /**
   * Buy again: a past wholesale order (purchase or order id) as order-sheet lines at the same quantities, priced today, out-of-stock flagged.
   */
  async getBuyerWholesaleReorder(requestParameters: GetBuyerWholesaleReorderRequest, initOverrides?: RequestInit): Promise<GetBuyerWholesaleReorderResponse> {
    const response = await this.getBuyerWholesaleReorderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Newest first, and only as far back as the retention window — the link between a person and a comparison is dropped after 180 days, so this thins out rather than growing forever.
   * What this buyer has compared lately.
   */
  async listBuyerActivityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerActivityResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/activity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerActivityResponseFromJSON(jsonValue));
  }

  /**
   * Newest first, and only as far back as the retention window — the link between a person and a comparison is dropped after 180 days, so this thins out rather than growing forever.
   * What this buyer has compared lately.
   */
  async listBuyerActivity(initOverrides?: RequestInit): Promise<ListBuyerActivityResponse> {
    const response = await this.listBuyerActivityRaw(initOverrides);
    return await response.value();
  }

  /**
   * An auction’s bid history, highest first, bidders anonymised.
   */
  async listBuyerAuctionBidsRaw(requestParameters: ListBuyerAuctionBidsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerAuctionBidsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listBuyerAuctionBids.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/auctions/{slug}/bids`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerAuctionBidsResponseFromJSON(jsonValue));
  }

  /**
   * An auction’s bid history, highest first, bidders anonymised.
   */
  async listBuyerAuctionBids(requestParameters: ListBuyerAuctionBidsRequest, initOverrides?: RequestInit): Promise<ListBuyerAuctionBidsResponse> {
    const response = await this.listBuyerAuctionBidsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Auctions you have bid in — bidding, won or lost (last 100).
   */
  async listBuyerAuctionsRaw(requestParameters: ListBuyerAuctionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerAuctionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.tab !== undefined) {
      queryParameters['tab'] = requestParameters.tab;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/auctions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerAuctionsResponseFromJSON(jsonValue));
  }

  /**
   * Auctions you have bid in — bidding, won or lost (last 100).
   */
  async listBuyerAuctions(requestParameters: ListBuyerAuctionsRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerAuctionsResponse> {
    const response = await this.listBuyerAuctionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your outfit boards: collages of listings, each with a share link.
   */
  async listBuyerBoardsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerBoardsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerBoardsResponseFromJSON(jsonValue));
  }

  /**
   * Your outfit boards: collages of listings, each with a share link.
   */
  async listBuyerBoards(initOverrides?: RequestInit): Promise<ListBuyerBoardsResponse> {
    const response = await this.listBuyerBoardsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Card-break spots you hold or bought, with what each pulled.
   */
  async listBuyerBreaksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/breaks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Card-break spots you hold or bought, with what each pulled.
   */
  async listBuyerBreaks(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerBreaksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your buyback guarantees and requests.
   */
  async listBuyerBuybacksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/buybacks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your buyback guarantees and requests.
   */
  async listBuyerBuybacks(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerBuybacksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Line items with the price captured when each was added. This is NOT a quote — shipping, tax and any discounts are computed at checkout against a delivery address, and the sum of these lines is not what you will be charged.
   * What is in your Crossly cart.
   */
  async listBuyerCartRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCartResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCartResponseFromJSON(jsonValue));
  }

  /**
   * Line items with the price captured when each was added. This is NOT a quote — shipping, tax and any discounts are computed at checkout against a delivery address, and the sum of these lines is not what you will be charged.
   * What is in your Crossly cart.
   */
  async listBuyerCart(initOverrides?: RequestInit): Promise<ListBuyerCartResponse> {
    const response = await this.listBuyerCartRaw(initOverrides);
    return await response.value();
  }

  /**
   * Items you saved for later out of your cart (last 200).
   */
  async listBuyerCartSavedRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCartResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cart/saved`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCartResponseFromJSON(jsonValue));
  }

  /**
   * Items you saved for later out of your cart (last 200).
   */
  async listBuyerCartSaved(initOverrides?: RequestInit): Promise<BuyerCartResponse> {
    const response = await this.listBuyerCartSavedRaw(initOverrides);
    return await response.value();
  }

  /**
   * `yourTurn: true` means the case is waiting on you. `meta.counts` covers every case, not just this status.
   * Resolution center — every case you opened (returns, not received, problems).
   */
  async listBuyerCasesRaw(requestParameters: ListBuyerCasesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCasesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cases`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCasesResponseFromJSON(jsonValue));
  }

  /**
   * `yourTurn: true` means the case is waiting on you. `meta.counts` covers every case, not just this status.
   * Resolution center — every case you opened (returns, not received, problems).
   */
  async listBuyerCases(requestParameters: ListBuyerCasesRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerCasesResponse> {
    const response = await this.listBuyerCasesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Newest first. `pending` means an order was reported and the retailer\'s return window has not closed; nothing is paid until it does. `expired` means a click was never reported as converting, which is the ordinary outcome for most clicks.
   * Your Scout cashback — pending, confirmed, paid.
   */
  async listBuyerCashbackRaw(requestParameters: ListBuyerCashbackRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCashbackResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/cashback`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCashbackResponseFromJSON(jsonValue));
  }

  /**
   * Newest first. `pending` means an order was reported and the retailer\'s return window has not closed; nothing is paid until it does. `expired` means a click was never reported as converting, which is the ordinary outcome for most clicks.
   * Your Scout cashback — pending, confirmed, paid.
   */
  async listBuyerCashback(requestParameters: ListBuyerCashbackRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerCashbackResponse> {
    const response = await this.listBuyerCashbackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Videos the seller recorded for this item on request, newest first, with the question each one answers.
   */
  async listBuyerCatalogListingVideosRaw(requestParameters: ListBuyerCatalogListingVideosRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCatalogListingVideosResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listBuyerCatalogListingVideos.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/videos`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCatalogListingVideosResponseFromJSON(jsonValue));
  }

  /**
   * Videos the seller recorded for this item on request, newest first, with the question each one answers.
   */
  async listBuyerCatalogListingVideos(requestParameters: ListBuyerCatalogListingVideosRequest, initOverrides?: RequestInit): Promise<ListBuyerCatalogListingVideosResponse> {
    const response = await this.listBuyerCatalogListingVideosRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sellers’ loyalty clubs you belong to: your spend with each, your tier and its discount, and the next tier.
   */
  async listBuyerClubsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerClubsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/clubs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerClubsResponseFromJSON(jsonValue));
  }

  /**
   * Sellers’ loyalty clubs you belong to: your spend with each, your tier and its discount, and the next tier.
   */
  async listBuyerClubs(initOverrides?: RequestInit): Promise<ListBuyerClubsResponse> {
    const response = await this.listBuyerClubsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sets you are collecting — a catalogue brand + model you own at least two pieces of — with owned / total and percent complete, most complete first; and whether you show on set leaderboards.
   */
  async listBuyerCollectionSetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/collection/sets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Sets you are collecting — a catalogue brand + model you own at least two pieces of — with owned / total and percent complete, most complete first; and whether you show on set leaderboards.
   */
  async listBuyerCollectionSets(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerCollectionSetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Spend approval requests (owners and accounts payable see all; others their own). ?status=pending|approved|declined|used|expired.
   */
  async listBuyerCompanyApprovalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company/approvals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Spend approval requests (owners and accounts payable see all; others their own). ?status=pending|approved|declined|used|expired.
   */
  async listBuyerCompanyApprovals(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerCompanyApprovalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your ship-together orders: parcels at the hub, and the one box out.
   */
  async listBuyerConsolidationsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/consolidations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your ship-together orders: parcels at the hub, and the one box out.
   */
  async listBuyerConsolidations(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerConsolidationsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Guests in a chat.
   */
  async listBuyerConversationGuestsRaw(requestParameters: ListBuyerConversationGuestsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerWishlistMembersResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBuyerConversationGuests.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/conversations/{id}/guests`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerWishlistMembersResponseFromJSON(jsonValue));
  }

  /**
   * Guests in a chat.
   */
  async listBuyerConversationGuests(requestParameters: ListBuyerConversationGuestsRequest, initOverrides?: RequestInit): Promise<ListBuyerWishlistMembersResponse> {
    const response = await this.listBuyerConversationGuestsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Creations you bought (decor, wearables, interactive objects, cards from packs) and your review of each.
   */
  async listBuyerCreationReviewableRaw(requestParameters: ListBuyerCreationReviewableRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCreationReviewableResponse>> {
    const queryParameters: any = {};

    if (requestParameters.purchaseRef !== undefined) {
      queryParameters['purchaseRef'] = requestParameters.purchaseRef;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/creations/reviewable`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCreationReviewableResponseFromJSON(jsonValue));
  }

  /**
   * Creations you bought (decor, wearables, interactive objects, cards from packs) and your review of each.
   */
  async listBuyerCreationReviewable(requestParameters: ListBuyerCreationReviewableRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerCreationReviewableResponse> {
    const response = await this.listBuyerCreationReviewableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Upcoming and live seller events across Crossly, soonest first.
   */
  async listBuyerEventsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerEventsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerEventsResponseFromJSON(jsonValue));
  }

  /**
   * Upcoming and live seller events across Crossly, soonest first.
   */
  async listBuyerEvents(initOverrides?: RequestInit): Promise<ListBuyerEventsResponse> {
    const response = await this.listBuyerEventsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Feedback you have left sellers, newest first — with the ids you revise by.
   */
  async listBuyerFeedbackRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerFeedbackResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/feedback`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerFeedbackResponseFromJSON(jsonValue));
  }

  /**
   * Feedback you have left sellers, newest first — with the ids you revise by.
   */
  async listBuyerFeedback(initOverrides?: RequestInit): Promise<ListBuyerFeedbackResponse> {
    const response = await this.listBuyerFeedbackRaw(initOverrides);
    return await response.value();
  }

  /**
   * Orders from the last 60 days that are on their way or arrived and still need your feedback.
   */
  async listBuyerFeedbackPendingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerFeedbackPendingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/feedback/pending`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerFeedbackPendingResponseFromJSON(jsonValue));
  }

  /**
   * Orders from the last 60 days that are on their way or arrived and still need your feedback.
   */
  async listBuyerFeedbackPending(initOverrides?: RequestInit): Promise<ListBuyerFeedbackPendingResponse> {
    const response = await this.listBuyerFeedbackPendingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your saved reference garments for fit comparison.
   */
  async listBuyerFitRefsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/fit/refs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your saved reference garments for fit comparison.
   */
  async listBuyerFitRefs(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerFitRefsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sellers you follow, with how many new listings each has since you last looked.
   */
  async listBuyerFollowingSellersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerFollowingSellersResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/following/sellers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerFollowingSellersResponseFromJSON(jsonValue));
  }

  /**
   * Sellers you follow, with how many new listings each has since you last looked.
   */
  async listBuyerFollowingSellers(initOverrides?: RequestInit): Promise<ListBuyerFollowingSellersResponse> {
    const response = await this.listBuyerFollowingSellersRaw(initOverrides);
    return await response.value();
  }

  /**
   * One row per gift card you redeemed. `meta.giftCreditCents` is the unspent, unexpired gift credit in your Crossly Bucks balance; `meta.nextExpiresAt` is the soonest date any of it lapses. Spending at checkout uses gift credit first.
   * Gift card credit on your account, and when it expires.
   */
  async listBuyerGiftCardCreditRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerGiftCardCreditResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/gift-cards/credit`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerGiftCardCreditResponseFromJSON(jsonValue));
  }

  /**
   * One row per gift card you redeemed. `meta.giftCreditCents` is the unspent, unexpired gift credit in your Crossly Bucks balance; `meta.nextExpiresAt` is the soonest date any of it lapses. Spending at checkout uses gift credit first.
   * Gift card credit on your account, and when it expires.
   */
  async listBuyerGiftCardCredit(initOverrides?: RequestInit): Promise<ListBuyerGiftCardCreditResponse> {
    const response = await this.listBuyerGiftCardCreditRaw(initOverrides);
    return await response.value();
  }

  /**
   * Status, recipient and delivery for each card you paid for. The code is masked unless you sent the card to your own email address. Abandoned (unpaid) checkouts are omitted.
   * Gift cards you bought, newest first.
   */
  async listBuyerGiftCardsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerGiftCardsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/gift-cards`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerGiftCardsResponseFromJSON(jsonValue));
  }

  /**
   * Status, recipient and delivery for each card you paid for. The code is masked unless you sent the card to your own email address. Abandoned (unpaid) checkouts are omitted.
   * Gift cards you bought, newest first.
   */
  async listBuyerGiftCards(initOverrides?: RequestInit): Promise<ListBuyerGiftCardsResponse> {
    const response = await this.listBuyerGiftCardsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Live listings for a recipient, interest and budget.
   */
  async listBuyerGiftFinderRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerGiftFinderResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/gift-finder`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerGiftFinderResponseFromJSON(jsonValue));
  }

  /**
   * Live listings for a recipient, interest and budget.
   */
  async listBuyerGiftFinder(initOverrides?: RequestInit): Promise<ListBuyerGiftFinderResponse> {
    const response = await this.listBuyerGiftFinderRaw(initOverrides);
    return await response.value();
  }

  /**
   * Items you sent as gifts: whether the teaser went out, whether it arrived and was opened, and any thank-you. Send one with `gift` on checkout.
   */
  async listBuyerGiftSentRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerGiftSentResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/gifts/sent`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerGiftSentResponseFromJSON(jsonValue));
  }

  /**
   * Items you sent as gifts: whether the teaser went out, whether it arrived and was opened, and any thank-you. Send one with `gift` on checkout.
   */
  async listBuyerGiftSent(initOverrides?: RequestInit): Promise<ListBuyerGiftSentResponse> {
    const response = await this.listBuyerGiftSentRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your co-builders: friends who may arrange your home with you.
   */
  async listBuyerHomeBuildersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerHomeBuildersResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home/builders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerHomeBuildersResponseFromJSON(jsonValue));
  }

  /**
   * Your co-builders: friends who may arrange your home with you.
   */
  async listBuyerHomeBuilders(initOverrides?: RequestInit): Promise<ListBuyerHomeBuildersResponse> {
    const response = await this.listBuyerHomeBuildersRaw(initOverrides);
    return await response.value();
  }

  /**
   * The homes you co-build, to visit and arrange.
   */
  async listBuyerHomeBuildingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerHomeBuildingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/homes/building`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerHomeBuildingResponseFromJSON(jsonValue));
  }

  /**
   * The homes you co-build, to visit and arrange.
   */
  async listBuyerHomeBuilding(initOverrides?: RequestInit): Promise<ListBuyerHomeBuildingResponse> {
    const response = await this.listBuyerHomeBuildingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Shop-the-look tags on a story or lookbook photo: each tagged listing and where it sits on the image (x, y as fractions).
   */
  async listBuyerHotspotsRaw(requestParameters: ListBuyerHotspotsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerHotspotsResponse>> {
    if (requestParameters.targetType === null || requestParameters.targetType === undefined) {
      throw new runtime.RequiredError('targetType','Required parameter requestParameters.targetType was null or undefined when calling listBuyerHotspots.');
    }

    if (requestParameters.targetId === null || requestParameters.targetId === undefined) {
      throw new runtime.RequiredError('targetId','Required parameter requestParameters.targetId was null or undefined when calling listBuyerHotspots.');
    }

    const queryParameters: any = {};

    if (requestParameters.targetType !== undefined) {
      queryParameters['targetType'] = requestParameters.targetType;
    }

    if (requestParameters.targetId !== undefined) {
      queryParameters['targetId'] = requestParameters.targetId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/hotspots`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerHotspotsResponseFromJSON(jsonValue));
  }

  /**
   * Shop-the-look tags on a story or lookbook photo: each tagged listing and where it sits on the image (x, y as fractions).
   */
  async listBuyerHotspots(requestParameters: ListBuyerHotspotsRequest, initOverrides?: RequestInit): Promise<ListBuyerHotspotsResponse> {
    const response = await this.listBuyerHotspotsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your buyer-agent hunts and what they did.
   */
  async listBuyerHuntsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerHuntsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/hunts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerHuntsResponseFromJSON(jsonValue));
  }

  /**
   * Your buyer-agent hunts and what they did.
   */
  async listBuyerHunts(initOverrides?: RequestInit): Promise<ListBuyerHuntsResponse> {
    const response = await this.listBuyerHuntsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your instant offers: live quotes, accepted ones awaiting a label, approved ones (with the prepaid label) and paid ones.
   */
  async listBuyerInstantOffersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/instant-offers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your instant offers: live quotes, accepted ones awaiting a label, approved ones (with the prepaid label) and paid ones.
   */
  async listBuyerInstantOffers(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerInstantOffersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your layaways: price, paid so far, what is left, and the installment schedule. Put an item on layaway at checkout with layawayItemIds.
   */
  async listBuyerLayawaysRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerLayawaysResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/layaways`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerLayawaysResponseFromJSON(jsonValue));
  }

  /**
   * Your layaways: price, paid so far, what is left, and the installment schedule. Put an item on layaway at checkout with layawayItemIds.
   */
  async listBuyerLayaways(initOverrides?: RequestInit): Promise<ListBuyerLayawaysResponse> {
    const response = await this.listBuyerLayawaysRaw(initOverrides);
    return await response.value();
  }

  /**
   * One-tap questions this listing supports; send one as `quick` on a message.
   */
  async listBuyerListingQuickQuestionsRaw(requestParameters: ListBuyerListingQuickQuestionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerListingQuickQuestionsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listBuyerListingQuickQuestions.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/quick-questions`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerListingQuickQuestionsResponseFromJSON(jsonValue));
  }

  /**
   * One-tap questions this listing supports; send one as `quick` on a message.
   */
  async listBuyerListingQuickQuestions(requestParameters: ListBuyerListingQuickQuestionsRequest, initOverrides?: RequestInit): Promise<ListBuyerListingQuickQuestionsResponse> {
    const response = await this.listBuyerListingQuickQuestionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The seller’s public reviews: summary, text, photos, replies.
   */
  async listBuyerListingSellerReviewsRaw(requestParameters: ListBuyerListingSellerReviewsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerListingSellerReviewsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listBuyerListingSellerReviews.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/seller-reviews`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerListingSellerReviewsResponseFromJSON(jsonValue));
  }

  /**
   * The seller’s public reviews: summary, text, photos, replies.
   */
  async listBuyerListingSellerReviews(requestParameters: ListBuyerListingSellerReviewsRequest, initOverrides?: RequestInit): Promise<ListBuyerListingSellerReviewsResponse> {
    const response = await this.listBuyerListingSellerReviewsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your one-box-per-show shipments: every order won in a show ships together, and postage is charged once (the rest refunded when it ships).
   */
  async listBuyerLiveShipmentsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerLiveShipmentsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/live-shipments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerLiveShipmentsResponseFromJSON(jsonValue));
  }

  /**
   * Your one-box-per-show shipments: every order won in a show ships together, and postage is charged once (the rest refunded when it ships).
   */
  async listBuyerLiveShipments(initOverrides?: RequestInit): Promise<ListBuyerLiveShipmentsResponse> {
    const response = await this.listBuyerLiveShipmentsRaw(initOverrides);
    return await response.value();
  }

  /**
   * What a live show will sell, in order: each item, its price, and whether it is still available.
   */
  async listBuyerLiveStreamLineupRaw(requestParameters: ListBuyerLiveStreamLineupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerLiveStreamLineupResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBuyerLiveStreamLineup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/live-streams/{id}/lineup`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerLiveStreamLineupResponseFromJSON(jsonValue));
  }

  /**
   * What a live show will sell, in order: each item, its price, and whether it is still available.
   */
  async listBuyerLiveStreamLineup(requestParameters: ListBuyerLiveStreamLineupRequest, initOverrides?: RequestInit): Promise<ListBuyerLiveStreamLineupResponse> {
    const response = await this.listBuyerLiveStreamLineupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your loyalty clubs: the tier you hold, progress and how to reach the next tier, the typed perks you hold now, and your history.
   */
  async listBuyerLoyaltyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerLoyaltyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/loyalty`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerLoyaltyResponseFromJSON(jsonValue));
  }

  /**
   * Your loyalty clubs: the tier you hold, progress and how to reach the next tier, the typed perks you hold now, and your history.
   */
  async listBuyerLoyalty(initOverrides?: RequestInit): Promise<ListBuyerLoyaltyResponse> {
    const response = await this.listBuyerLoyaltyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your points history at a club: purchases, hunts, event check-ins, photo reviews, group buys and rewards you redeemed.
   */
  async listBuyerLoyaltyPointsRaw(requestParameters: ListBuyerLoyaltyPointsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerLoyaltyPointsResponse>> {
    if (requestParameters.clubId === null || requestParameters.clubId === undefined) {
      throw new runtime.RequiredError('clubId','Required parameter requestParameters.clubId was null or undefined when calling listBuyerLoyaltyPoints.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/loyalty/{clubId}/points`.replace(`{${"clubId"}}`, encodeURIComponent(String(requestParameters.clubId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerLoyaltyPointsResponseFromJSON(jsonValue));
  }

  /**
   * Your points history at a club: purchases, hunts, event check-ins, photo reviews, group buys and rewards you redeemed.
   */
  async listBuyerLoyaltyPoints(requestParameters: ListBuyerLoyaltyPointsRequest, initOverrides?: RequestInit): Promise<ListBuyerLoyaltyPointsResponse> {
    const response = await this.listBuyerLoyaltyPointsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your resting market bids.
   */
  async listBuyerMarketBidsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/market/bids`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your resting market bids.
   */
  async listBuyerMarketBids(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerMarketBidsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Market variants you watch, with the price you are waiting for.
   */
  async listBuyerMarketWatchesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/market/watches`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Market variants you watch, with the price you are waiting for.
   */
  async listBuyerMarketWatches(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerMarketWatchesRaw(initOverrides);
    return await response.value();
  }

  /**
   * `awaitingBuyer: true` is a seller counter waiting on you — answer it with POST /v1/buyer/offers/{id}/respond. `redeemable: true` is an accepted offer you can pay for on Crossly. Amounts are integer cents.
   * Offers you have made, newest first (last 100).
   */
  async listBuyerOffersRaw(requestParameters: ListBuyerOffersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerOffersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.awaitingBuyer !== undefined) {
      queryParameters['awaitingBuyer'] = requestParameters.awaitingBuyer;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/offers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerOffersResponseFromJSON(jsonValue));
  }

  /**
   * `awaitingBuyer: true` is a seller counter waiting on you — answer it with POST /v1/buyer/offers/{id}/respond. `redeemable: true` is an accepted offer you can pay for on Crossly. Amounts are integer cents.
   * Offers you have made, newest first (last 100).
   */
  async listBuyerOffers(requestParameters: ListBuyerOffersRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerOffersResponse> {
    const response = await this.listBuyerOffersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What you have bought on Crossly, newest first.
   */
  async listBuyerOrdersRaw(requestParameters: ListBuyerOrdersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerOrdersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/orders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerOrdersResponseFromJSON(jsonValue));
  }

  /**
   * What you have bought on Crossly, newest first.
   */
  async listBuyerOrders(requestParameters: ListBuyerOrdersRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerOrdersResponse> {
    const response = await this.listBuyerOrdersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your pulls: what you got, its value, sell-back status, and the fairness proof for each (the server seed once rotated).
   */
  async listBuyerPackOpeningsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerPackOpeningsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/pack-openings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerPackOpeningsResponseFromJSON(jsonValue));
  }

  /**
   * Your pulls: what you got, its value, sell-back status, and the fairness proof for each (the server seed once rotated).
   */
  async listBuyerPackOpenings(initOverrides?: RequestInit): Promise<ListBuyerPackOpeningsResponse> {
    const response = await this.listBuyerPackOpeningsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Packs you can open: price, every tier with its published odds, what is left in it and its value range, and the expected value of one opening.
   */
  async listBuyerPacksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerPacksResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/packs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerPacksResponseFromJSON(jsonValue));
  }

  /**
   * Packs you can open: price, every tier with its published odds, what is left in it and its value range, and the expected value of one opening.
   */
  async listBuyerPacks(initOverrides?: RequestInit): Promise<ListBuyerPacksResponse> {
    const response = await this.listBuyerPacksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Themed shopping parties, live and upcoming.
   */
  async listBuyerPartiesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerPartiesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/parties`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerPartiesResponseFromJSON(jsonValue));
  }

  /**
   * Themed shopping parties, live and upcoming.
   */
  async listBuyerParties(initOverrides?: RequestInit): Promise<ListBuyerPartiesResponse> {
    const response = await this.listBuyerPartiesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Listings shared to a party, featured first.
   */
  async listBuyerPartyListingsRaw(requestParameters: ListBuyerPartyListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listBuyerPartyListings.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/parties/{slug}/listings`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Listings shared to a party, featured first.
   */
  async listBuyerPartyListings(requestParameters: ListBuyerPartyListingsRequest, initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerPartyListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Brand, last 4, expiry and whether it is your default. The `id` is what checkout and auction bids take as `paymentMethodId`.
   * Your saved cards, the default first.
   */
  async listBuyerPaymentMethodsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerPaymentMethodsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/payment-methods`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerPaymentMethodsResponseFromJSON(jsonValue));
  }

  /**
   * Brand, last 4, expiry and whether it is your default. The `id` is what checkout and auction bids take as `paymentMethodId`.
   * Your saved cards, the default first.
   */
  async listBuyerPaymentMethods(initOverrides?: RequestInit): Promise<ListBuyerPaymentMethodsResponse> {
    const response = await this.listBuyerPaymentMethodsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Carrier pickup points (UPS Access Point / FedEx Hold at Location) near an address; pass one as `pickupPoint` to POST /v1/buyer/checkout.
   */
  async listBuyerPickupPointsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/pickup-points`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Carrier pickup points (UPS Access Point / FedEx Hold at Location) near an address; pass one as `pickupPoint` to POST /v1/buyer/checkout.
   */
  async listBuyerPickupPoints(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerPickupPointsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your protection plans (bought at checkout with `protection`): status, term, coverage, contract id, and any refund.
   */
  async listBuyerProtectionPlansRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerProtectionPlansResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/protection-plans`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerProtectionPlansResponseFromJSON(jsonValue));
  }

  /**
   * Your protection plans (bought at checkout with `protection`): status, term, coverage, contract id, and any refund.
   */
  async listBuyerProtectionPlans(initOverrides?: RequestInit): Promise<ListBuyerProtectionPlansResponse> {
    const response = await this.listBuyerProtectionPlansRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your gift registries.
   */
  async listBuyerRegistriesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerRegistriesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerRegistriesResponseFromJSON(jsonValue));
  }

  /**
   * Your gift registries.
   */
  async listBuyerRegistries(initOverrides?: RequestInit): Promise<ListBuyerRegistriesResponse> {
    const response = await this.listBuyerRegistriesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your thank-you list: who bought what off the registry, and whether you have thanked them.
   */
  async listBuyerRegistryGiftsRaw(requestParameters: ListBuyerRegistryGiftsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerRegistryGiftsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBuyerRegistryGifts.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries/{id}/gifts`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerRegistryGiftsResponseFromJSON(jsonValue));
  }

  /**
   * Your thank-you list: who bought what off the registry, and whether you have thanked them.
   */
  async listBuyerRegistryGifts(requestParameters: ListBuyerRegistryGiftsRequest, initOverrides?: RequestInit): Promise<ListBuyerRegistryGiftsResponse> {
    const response = await this.listBuyerRegistryGiftsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Find a registry by its name or the registrant’s name. Current and recent registries only.
   */
  async listBuyerRegistrySearchRaw(requestParameters: ListBuyerRegistrySearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerRegistrySearchResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerRegistrySearchResponseFromJSON(jsonValue));
  }

  /**
   * Find a registry by its name or the registrant’s name. Current and recent registries only.
   */
  async listBuyerRegistrySearch(requestParameters: ListBuyerRegistrySearchRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerRegistrySearchResponse> {
    const response = await this.listBuyerRegistrySearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your rentals: dates, status (reserved, out, returned, claimed, closed, cancelled), the return label, and what happened to the deposit.
   */
  async listBuyerRentalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerRentalsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/rentals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerRentalsResponseFromJSON(jsonValue));
  }

  /**
   * Your rentals: dates, status (reserved, out, returned, claimed, closed, cancelled), the return label, and what happened to the deposit.
   */
  async listBuyerRentals(initOverrides?: RequestInit): Promise<ListBuyerRentalsResponse> {
    const response = await this.listBuyerRentalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Delivered orders with a size that you haven’t said how they fit (the last 60 days).
   */
  async listBuyerSizeMemoryPromptsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerSizeMemoryPromptsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/size-memory/prompts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerSizeMemoryPromptsResponseFromJSON(jsonValue));
  }

  /**
   * Delivered orders with a size that you haven’t said how they fit (the last 60 days).
   */
  async listBuyerSizeMemoryPrompts(initOverrides?: RequestInit): Promise<ListBuyerSizeMemoryPromptsResponse> {
    const response = await this.listBuyerSizeMemoryPromptsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The sizes learned from what you bought and kept, by kind of item (shoes, tops, bottoms, dresses, outerwear) and department.
   */
  async listBuyerSizeMemorySizesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerSizeMemorySizesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/size-memory/sizes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerSizeMemorySizesResponseFromJSON(jsonValue));
  }

  /**
   * The sizes learned from what you bought and kept, by kind of item (shoes, tops, bottoms, dresses, outerwear) and department.
   */
  async listBuyerSizeMemorySizes(initOverrides?: RequestInit): Promise<ListBuyerSizeMemorySizesResponse> {
    const response = await this.listBuyerSizeMemorySizesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Purchases you split, with each share’s status.
   */
  async listBuyerSplitsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/splits`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Purchases you split, with each share’s status.
   */
  async listBuyerSplits(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerSplitsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your store credit at every store you hold some: balance and when the soonest part expires. It is spent automatically on that store’s items at checkout.
   */
  async listBuyerStoreCreditRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerStoreCreditResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/store-credit`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerStoreCreditResponseFromJSON(jsonValue));
  }

  /**
   * Your store credit at every store you hold some: balance and when the soonest part expires. It is spent automatically on that store’s items at checkout.
   */
  async listBuyerStoreCredit(initOverrides?: RequestInit): Promise<ListBuyerStoreCreditResponse> {
    const response = await this.listBuyerStoreCreditRaw(initOverrides);
    return await response.value();
  }

  /**
   * A store\'s live listings, filtered by tag, category, text and program chips (f: on_sale, discount_eligible, code_eligible, group_buy_active, rentable, wholesale_available…; all must hold), sorted; each card carries its program badges.
   */
  async listBuyerStoreListingsRaw(requestParameters: ListBuyerStoreListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerStoreListingsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listBuyerStoreListings.');
    }

    const queryParameters: any = {};

    if (requestParameters.tag !== undefined) {
      queryParameters['tag'] = requestParameters.tag;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.sub !== undefined) {
      queryParameters['sub'] = requestParameters.sub;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.f !== undefined) {
      queryParameters['f'] = requestParameters.f;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.offset !== undefined) {
      queryParameters['offset'] = requestParameters.offset;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/stores/{slug}/listings`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerStoreListingsResponseFromJSON(jsonValue));
  }

  /**
   * A store\'s live listings, filtered by tag, category, text and program chips (f: on_sale, discount_eligible, code_eligible, group_buy_active, rentable, wholesale_available…; all must hold), sorted; each card carries its program badges.
   */
  async listBuyerStoreListings(requestParameters: ListBuyerStoreListingsRequest, initOverrides?: RequestInit): Promise<ListBuyerStoreListingsResponse> {
    const response = await this.listBuyerStoreListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your subscribe & save standing orders.
   */
  async listBuyerSubscriptionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerSubscriptionsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/subscriptions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerSubscriptionsResponseFromJSON(jsonValue));
  }

  /**
   * Your subscribe & save standing orders.
   */
  async listBuyerSubscriptions(initOverrides?: RequestInit): Promise<ListBuyerSubscriptionsResponse> {
    const response = await this.listBuyerSubscriptionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Shop-together rooms you are in.
   */
  async listBuyerTogetherRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerTogetherResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/together`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerTogetherResponseFromJSON(jsonValue));
  }

  /**
   * Shop-together rooms you are in.
   */
  async listBuyerTogether(initOverrides?: RequestInit): Promise<ListBuyerTogetherResponse> {
    const response = await this.listBuyerTogetherRaw(initOverrides);
    return await response.value();
  }

  /**
   * A seller answers a request by quoting one shipping figure for every item of theirs in your cart. `matchesCart: false` means the cart changed since, so the quote will not apply at checkout.
   * Your combined-shipping total requests, newest per seller.
   */
  async listBuyerTotalRequestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerTotalRequestsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/total-requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerTotalRequestsResponseFromJSON(jsonValue));
  }

  /**
   * A seller answers a request by quoting one shipping figure for every item of theirs in your cart. `matchesCart: false` means the cart changed since, so the quote will not apply at checkout.
   * Your combined-shipping total requests, newest per seller.
   */
  async listBuyerTotalRequests(initOverrides?: RequestInit): Promise<ListBuyerTotalRequestsResponse> {
    const response = await this.listBuyerTotalRequestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your AI try-ons: the rendered images (labelled AI-generated wherever shown).
   */
  async listBuyerTryOnsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerTryOnsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/try-ons`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerTryOnsResponseFromJSON(jsonValue));
  }

  /**
   * Your AI try-ons: the rendered images (labelled AI-generated wherever shown).
   */
  async listBuyerTryOns(initOverrides?: RequestInit): Promise<ListBuyerTryOnsResponse> {
    const response = await this.listBuyerTryOnsRaw(initOverrides);
    return await response.value();
  }

  /**
   * What you own in the Crossly vault: stored (authenticated, on a shelf), listed for sale, or on its way home — with the price to ship one home.
   */
  async listBuyerVaultRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultResponseFromJSON(jsonValue));
  }

  /**
   * What you own in the Crossly vault: stored (authenticated, on a shelf), listed for sale, or on its way home — with the price to ship one home.
   */
  async listBuyerVault(initOverrides?: RequestInit): Promise<ListBuyerVaultResponse> {
    const response = await this.listBuyerVaultRaw(initOverrides);
    return await response.value();
  }

  /**
   * Each unit you hold in the vault at its market price, with the mark’s quality (A or B reliable, C indicative, none), cost, P&L and where it stands (stored, listed, lent, pledged, at the grader); `meta` carries the totals and the units you have out on loan.
   */
  async listBuyerVaultMarketHoldingsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketHoldingsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/holdings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketHoldingsResponseFromJSON(jsonValue));
  }

  /**
   * Each unit you hold in the vault at its market price, with the mark’s quality (A or B reliable, C indicative, none), cost, P&L and where it stands (stored, listed, lent, pledged, at the grader); `meta` carries the totals and the units you have out on loan.
   */
  async listBuyerVaultMarketHoldings(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketHoldingsResponse> {
    const response = await this.listBuyerVaultMarketHoldingsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Crossly indexes over vault book keys (category, brand, curated, composite, segment, and your own), each with its level now and change since the last daily close. Index levels are valued only from the book’s marks.
   */
  async listBuyerVaultMarketIndexesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketIndexesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/indexes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketIndexesResponseFromJSON(jsonValue));
  }

  /**
   * Crossly indexes over vault book keys (category, brand, curated, composite, segment, and your own), each with its level now and change since the last daily close. Index levels are valued only from the book’s marks.
   */
  async listBuyerVaultMarketIndexes(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketIndexesResponse> {
    const response = await this.listBuyerVaultMarketIndexesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Instant Exit quotes for what you hold, one per book key: the best resting bid (yours left out), its share of the mark, the bid levels, units held and which are free to sell, and why a key cannot be sold instantly. A quote, not an order.
   */
  async listBuyerVaultMarketInstantExitRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketInstantExitResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/instant-exit`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketInstantExitResponseFromJSON(jsonValue));
  }

  /**
   * Instant Exit quotes for what you hold, one per book key: the best resting bid (yours left out), its share of the mark, the bid levels, units held and which are free to sell, and why a key cannot be sold instantly. A quote, not an order.
   */
  async listBuyerVaultMarketInstantExit(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketInstantExitResponse> {
    const response = await this.listBuyerVaultMarketInstantExitRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your options strategies (working by default) with their legs, net price per unit and fills. Read only.
   */
  async listBuyerVaultMarketOptionCombosRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketOptionCombosResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/combos`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketOptionCombosResponseFromJSON(jsonValue));
  }

  /**
   * Your options strategies (working by default) with their legs, net price per unit and fills. Read only.
   */
  async listBuyerVaultMarketOptionCombos(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketOptionCombosResponse> {
    const response = await this.listBuyerVaultMarketOptionCombosRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your options notices: expiry warnings, auto-closes, exercises, assignments, expiries worthless and rolls. Read only.
   */
  async listBuyerVaultMarketOptionNoticesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketOptionNoticesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/notices`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketOptionNoticesResponseFromJSON(jsonValue));
  }

  /**
   * Your options notices: expiry warnings, auto-closes, exercises, assignments, expiries worthless and rolls. Read only.
   */
  async listBuyerVaultMarketOptionNotices(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketOptionNoticesResponse> {
    const response = await this.listBuyerVaultMarketOptionNoticesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Fractional options series on Crossly prices (indexes, and tier A item keys with 90 days of reliable marks): underlying, status and eligibility. Read only.
   */
  async listBuyerVaultMarketOptionSeriesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketOptionSeriesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/series`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketOptionSeriesResponseFromJSON(jsonValue));
  }

  /**
   * Fractional options series on Crossly prices (indexes, and tier A item keys with 90 days of reliable marks): underlying, status and eligibility. Read only.
   */
  async listBuyerVaultMarketOptionSeries(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketOptionSeriesResponse> {
    const response = await this.listBuyerVaultMarketOptionSeriesRaw(initOverrides);
    return await response.value();
  }

  /**
   * The options strategies the picker builds (vertical, calendar, diagonal, straddle, strangle, butterfly, iron condor, collar) and what each does. Read only.
   */
  async listBuyerVaultMarketOptionStrategiesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketOptionStrategiesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/options/strategies`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketOptionStrategiesResponseFromJSON(jsonValue));
  }

  /**
   * The options strategies the picker builds (vertical, calendar, diagonal, straddle, strangle, butterfly, iron condor, collar) and what each does. Read only.
   */
  async listBuyerVaultMarketOptionStrategies(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketOptionStrategiesResponse> {
    const response = await this.listBuyerVaultMarketOptionStrategiesRaw(initOverrides);
    return await response.value();
  }

  /**
   * A prediction market’s (or series’) discussion thread. Read only.
   */
  async listBuyerVaultMarketPredictionCommentsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketPredictionCommentsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/comments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketPredictionCommentsResponseFromJSON(jsonValue));
  }

  /**
   * A prediction market’s (or series’) discussion thread. Read only.
   */
  async listBuyerVaultMarketPredictionComments(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketPredictionCommentsResponse> {
    const response = await this.listBuyerVaultMarketPredictionCommentsRaw(initOverrides);
    return await response.value();
  }

  /**
   * \"Will it hit?\" prediction markets on Crossly prices (filter by book key, index slug, kind, status, expiry or text): strike, expiry, best Yes bid and ask, last price and the probability (the market\'s own price, display only).
   */
  async listBuyerVaultMarketPredictionMarketsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketPredictionMarketsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/markets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketPredictionMarketsResponseFromJSON(jsonValue));
  }

  /**
   * \"Will it hit?\" prediction markets on Crossly prices (filter by book key, index slug, kind, status, expiry or text): strike, expiry, best Yes bid and ask, last price and the probability (the market\'s own price, display only).
   */
  async listBuyerVaultMarketPredictionMarkets(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketPredictionMarketsResponse> {
    const response = await this.listBuyerVaultMarketPredictionMarketsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your prediction positions (practice and live): side, contracts, cost, value at the last price, payout or refund once settled.
   */
  async listBuyerVaultMarketPredictionPositionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketPredictionPositionsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/predictions/positions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketPredictionPositionsResponseFromJSON(jsonValue));
  }

  /**
   * Your prediction positions (practice and live): side, contracts, cost, value at the last price, payout or refund once settled.
   */
  async listBuyerVaultMarketPredictionPositions(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketPredictionPositionsResponse> {
    const response = await this.listBuyerVaultMarketPredictionPositionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your recurring Vault Shares auto-invest plans.
   */
  async listBuyerVaultMarketShareAutoInvestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketShareAutoInvestResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/auto-invest`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketShareAutoInvestResponseFromJSON(jsonValue));
  }

  /**
   * Your recurring Vault Shares auto-invest plans.
   */
  async listBuyerVaultMarketShareAutoInvest(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketShareAutoInvestResponse> {
    const response = await this.listBuyerVaultMarketShareAutoInvestRaw(initOverrides);
    return await response.value();
  }

  /**
   * Theme baskets: model portfolios of Vault Shares series you would own directly, never a fund.
   */
  async listBuyerVaultMarketShareBasketsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketShareBasketsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/baskets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketShareBasketsResponseFromJSON(jsonValue));
  }

  /**
   * Theme baskets: model portfolios of Vault Shares series you would own directly, never a fund.
   */
  async listBuyerVaultMarketShareBaskets(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketShareBasketsResponse> {
    const response = await this.listBuyerVaultMarketShareBasketsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Upcoming and open Vault Shares drops: phase, countdown, allocation (first come, pro-rata or lottery), your Crossly One early-access time (never a better price).
   */
  async listBuyerVaultMarketShareDropsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketShareDropsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/drops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketShareDropsResponseFromJSON(jsonValue));
  }

  /**
   * Upcoming and open Vault Shares drops: phase, countdown, allocation (first come, pro-rata or lottery), your Crossly One early-access time (never a better price).
   */
  async listBuyerVaultMarketShareDrops(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketShareDropsResponse> {
    const response = await this.listBuyerVaultMarketShareDropsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Vault Shares gifts you sent or were offered.
   */
  async listBuyerVaultMarketShareGiftsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketShareGiftsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/gifts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketShareGiftsResponseFromJSON(jsonValue));
  }

  /**
   * Vault Shares gifts you sent or were offered.
   */
  async listBuyerVaultMarketShareGifts(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketShareGiftsResponse> {
    const response = await this.listBuyerVaultMarketShareGiftsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Vault Shares series: open offerings first, then trading. Terms, progress, last share price and implied item value, and your holding.
   */
  async listBuyerVaultMarketShareSeriesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketShareSeriesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/shares/series`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketShareSeriesResponseFromJSON(jsonValue));
  }

  /**
   * Vault Shares series: open offerings first, then trading. Terms, progress, last share price and implied item value, and your holding.
   */
  async listBuyerVaultMarketShareSeries(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketShareSeriesResponse> {
    const response = await this.listBuyerVaultMarketShareSeriesRaw(initOverrides);
    return await response.value();
  }

  /**
   * The book keys you watch, with mark and its quality, 24 h and 7 d change, and the last 30 daily marks.
   */
  async listBuyerVaultMarketWatchlistRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVaultMarketWatchlistResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/vault-markets/watchlist`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVaultMarketWatchlistResponseFromJSON(jsonValue));
  }

  /**
   * The book keys you watch, with mark and its quality, 24 h and 7 d change, and the last 30 daily marks.
   */
  async listBuyerVaultMarketWatchlist(initOverrides?: RequestInit): Promise<ListBuyerVaultMarketWatchlistResponse> {
    const response = await this.listBuyerVaultMarketWatchlistRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your video requests and their answers.
   */
  async listBuyerVideoRequestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerVideoRequestsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/video-requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerVideoRequestsResponseFromJSON(jsonValue));
  }

  /**
   * Your video requests and their answers.
   */
  async listBuyerVideoRequests(initOverrides?: RequestInit): Promise<ListBuyerVideoRequestsResponse> {
    const response = await this.listBuyerVideoRequestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The perks your wallets unlock: each Collection holders deal (a shop’s percent off for holders of a collection) and creator shop perk on a collection a linked wallet or your Crossly wallet holds, best first. Checkout applies the best one; perks never stack with each other.
   */
  async listBuyerWalletPerksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerWalletPerksResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wallet/perks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerWalletPerksResponseFromJSON(jsonValue));
  }

  /**
   * The perks your wallets unlock: each Collection holders deal (a shop’s percent off for holders of a collection) and creator shop perk on a collection a linked wallet or your Crossly wallet holds, best first. Checkout applies the best one; perks never stack with each other.
   */
  async listBuyerWalletPerks(initOverrides?: RequestInit): Promise<ListBuyerWalletPerksResponse> {
    const response = await this.listBuyerWalletPerksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Upcoming and live trade drops open to you: drops sellers release only to their approved trade buyers or to a catalog audience. kind prebook = reserve quantity now with a deposit (depositBps) at checkout; the balance is invoiced when the seller releases the stock.
   */
  async listBuyerWholesaleDropsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerWholesaleDropsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/drops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerWholesaleDropsResponseFromJSON(jsonValue));
  }

  /**
   * Upcoming and live trade drops open to you: drops sellers release only to their approved trade buyers or to a catalog audience. kind prebook = reserve quantity now with a deposit (depositBps) at checkout; the balance is invoiced when the seller releases the stock.
   */
  async listBuyerWholesaleDrops(initOverrides?: RequestInit): Promise<ListBuyerWholesaleDropsResponse> {
    const response = await this.listBuyerWholesaleDropsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your freight (LTL) quote requests to sellers, with the seller\'s figure in cents once quoted.
   */
  async listBuyerWholesaleFreightRequestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/freight-requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your freight (LTL) quote requests to sellers, with the seller\'s figure in cents once quoted.
   */
  async listBuyerWholesaleFreightRequests(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerWholesaleFreightRequestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your saved wholesale order sheets (one seller each), newest first.
   */
  async listBuyerWholesaleOrderSheetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/order-sheets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your saved wholesale order sheets (one seller each), newest first.
   */
  async listBuyerWholesaleOrderSheets(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerWholesaleOrderSheetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your past wholesale orders (trade-priced or on account), newest first — the starting point for reorder.
   */
  async listBuyerWholesaleOrdersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/orders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your past wholesale orders (trade-priced or on account), newest first — the starting point for reorder.
   */
  async listBuyerWholesaleOrders(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerWholesaleOrdersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your pre-books: the drop, item, quantity, deposit paid, balance, status (awaiting_release, invoiced, paid, cancelled, failed) and the balance invoice once the seller released the stock.
   */
  async listBuyerWholesalePrebooksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerWholesalePrebooksResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/prebooks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerWholesalePrebooksResponseFromJSON(jsonValue));
  }

  /**
   * Your pre-books: the drop, item, quantity, deposit paid, balance, status (awaiting_release, invoiced, paid, cancelled, failed) and the balance invoice once the seller released the stock.
   */
  async listBuyerWholesalePrebooks(initOverrides?: RequestInit): Promise<ListBuyerWholesalePrebooksResponse> {
    const response = await this.listBuyerWholesalePrebooksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your requests for a quote (RFQ) to wholesale sellers. ?status=open|all|requested|answered|accepted|declined|withdrawn|expired. An answered or accepted quote past expiresAt reads expired.
   */
  async listBuyerWholesaleQuotesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/quotes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your requests for a quote (RFQ) to wholesale sellers. ?status=open|all|requested|answered|accepted|declined|withdrawn|expired. An answered or accepted quote past expiresAt reads expired.
   */
  async listBuyerWholesaleQuotes(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerWholesaleQuotesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your open trade balances per seller in aging buckets (current, 1-30, 31-60, 61-90, 90+ days past due), with the invoices behind them.
   */
  async listBuyerWholesaleStatementRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/statement`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * Your open trade balances per seller in aging buckets (current, 1-30, 31-60, 61-90, 90+ days past due), with the invoices behind them.
   */
  async listBuyerWholesaleStatement(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerWholesaleStatementRaw(initOverrides);
    return await response.value();
  }

  /**
   * The sellers you trade with: catalogs you can open, your terms (net days, credit limit, discount), customer groups, and what you owe each.
   */
  async listBuyerWholesaleSuppliersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/suppliers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponse3FromJSON(jsonValue));
  }

  /**
   * The sellers you trade with: catalogs you can open, your terms (net days, credit limit, discount), customer groups, and what you owe each.
   */
  async listBuyerWholesaleSuppliers(initOverrides?: RequestInit): Promise<BuyerResponse3> {
    const response = await this.listBuyerWholesaleSuppliersRaw(initOverrides);
    return await response.value();
  }

  /**
   * What is on one wishlist.
   */
  async listBuyerWishlistItemsRaw(requestParameters: ListBuyerWishlistItemsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerWishlistItemsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBuyerWishlistItems.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerWishlistItemsResponseFromJSON(jsonValue));
  }

  /**
   * What is on one wishlist.
   */
  async listBuyerWishlistItems(requestParameters: ListBuyerWishlistItemsRequest, initOverrides?: RequestInit): Promise<ListBuyerWishlistItemsResponse> {
    const response = await this.listBuyerWishlistItemsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Co-editors of a shared wishlist.
   */
  async listBuyerWishlistMembersRaw(requestParameters: ListBuyerWishlistMembersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerWishlistMembersResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBuyerWishlistMembers.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}/members`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerWishlistMembersResponseFromJSON(jsonValue));
  }

  /**
   * Co-editors of a shared wishlist.
   */
  async listBuyerWishlistMembers(requestParameters: ListBuyerWishlistMembersRequest, initOverrides?: RequestInit): Promise<ListBuyerWishlistMembersResponse> {
    const response = await this.listBuyerWishlistMembersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your wishlists.
   */
  async listBuyerWishlistsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerWishlistsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerWishlistsResponseFromJSON(jsonValue));
  }

  /**
   * Your wishlists.
   */
  async listBuyerWishlists(initOverrides?: RequestInit): Promise<ListBuyerWishlistsResponse> {
    const response = await this.listBuyerWishlistsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rename a board, change its description, or make it public / private.
   */
  async updateBuyerBoardRaw(requestParameters: UpdateBuyerBoardOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerBoard.');
    }

    if (requestParameters.updateBuyerBoardRequest === null || requestParameters.updateBuyerBoardRequest === undefined) {
      throw new runtime.RequiredError('updateBuyerBoardRequest','Required parameter requestParameters.updateBuyerBoardRequest was null or undefined when calling updateBuyerBoard.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerBoardRequestToJSON(requestParameters.updateBuyerBoardRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Rename a board, change its description, or make it public / private.
   */
  async updateBuyerBoard(requestParameters: UpdateBuyerBoardOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.updateBuyerBoardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace a board’s layout: items by platform listing id or slug, with x, y, w (0–1) and z. At most 40.
   */
  async updateBuyerBoardLayoutRaw(requestParameters: UpdateBuyerBoardLayoutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerBoardResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerBoardLayout.');
    }

    if (requestParameters.updateBuyerBoardLayoutRequest === null || requestParameters.updateBuyerBoardLayoutRequest === undefined) {
      throw new runtime.RequiredError('updateBuyerBoardLayoutRequest','Required parameter requestParameters.updateBuyerBoardLayoutRequest was null or undefined when calling updateBuyerBoardLayout.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/boards/{id}/layout`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerBoardLayoutRequestToJSON(requestParameters.updateBuyerBoardLayoutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerBoardResponseFromJSON(jsonValue));
  }

  /**
   * Replace a board’s layout: items by platform listing id or slug, with x, y, w (0–1) and z. At most 40.
   */
  async updateBuyerBoardLayout(requestParameters: UpdateBuyerBoardLayoutOperationRequest, initOverrides?: RequestInit): Promise<BuyerBoardResponse> {
    const response = await this.updateBuyerBoardLayoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Show or hide yourself (by your public handle) on set leaderboards.
   */
  async updateBuyerCollectionSetLeaderboardRaw(requestParameters: UpdateBuyerCollectionSetLeaderboardOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBuyerCollectionSetLeaderboardResponse>> {
    if (requestParameters.updateBuyerCollectionSetLeaderboardRequest === null || requestParameters.updateBuyerCollectionSetLeaderboardRequest === undefined) {
      throw new runtime.RequiredError('updateBuyerCollectionSetLeaderboardRequest','Required parameter requestParameters.updateBuyerCollectionSetLeaderboardRequest was null or undefined when calling updateBuyerCollectionSetLeaderboard.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/collection/sets/leaderboard`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerCollectionSetLeaderboardRequestToJSON(requestParameters.updateBuyerCollectionSetLeaderboardRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBuyerCollectionSetLeaderboardResponseFromJSON(jsonValue));
  }

  /**
   * Show or hide yourself (by your public handle) on set leaderboards.
   */
  async updateBuyerCollectionSetLeaderboard(requestParameters: UpdateBuyerCollectionSetLeaderboardOperationRequest, initOverrides?: RequestInit): Promise<UpdateBuyerCollectionSetLeaderboardResponse> {
    const response = await this.updateBuyerCollectionSetLeaderboardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename the company or change its tax id / website (owner).
   */
  async updateBuyerCompanyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCompanyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCompanyResponseFromJSON(jsonValue));
  }

  /**
   * Rename the company or change its tax id / website (owner).
   */
  async updateBuyerCompany(initOverrides?: RequestInit): Promise<BuyerCompanyResponse> {
    const response = await this.updateBuyerCompanyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Replace the shared address book (owner): addresses [{ id, label, name, line1, line2?, city, region, postalCode, country, phone?, isDefault? }], at most 20.
   */
  async updateBuyerCompanyAddressRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCompanyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company/addresses`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCompanyResponseFromJSON(jsonValue));
  }

  /**
   * Replace the shared address book (owner): addresses [{ id, label, name, line1, line2?, city, region, postalCode, country, phone?, isDefault? }], at most 20.
   */
  async updateBuyerCompanyAddress(initOverrides?: RequestInit): Promise<BuyerCompanyResponse> {
    const response = await this.updateBuyerCompanyAddressRaw(initOverrides);
    return await response.value();
  }

  /**
   * Change a member\'s role or approval limit (owner). The last owner stays an owner.
   */
  async updateBuyerCompanyMemberRaw(requestParameters: UpdateBuyerCompanyMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerCompanyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerCompanyMember.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/company/members/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerCompanyResponseFromJSON(jsonValue));
  }

  /**
   * Change a member\'s role or approval limit (owner). The last owner stays an owner.
   */
  async updateBuyerCompanyMember(requestParameters: UpdateBuyerCompanyMemberRequest, initOverrides?: RequestInit): Promise<BuyerCompanyResponse> {
    const response = await this.updateBuyerCompanyMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only a buyer of it may review it (a bought copy, or a pack that held the card). One review per creation; a second call replaces it. The comment is moderated.
   * Review a creation you bought (or change your review): 1-5 stars and an optional comment.
   */
  async updateBuyerCreationReviewRaw(requestParameters: UpdateBuyerCreationReviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBuyerCreationReviewResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling updateBuyerCreationReview.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerCreationReview.');
    }

    if (requestParameters.updateBuyerCreationReviewRequest === null || requestParameters.updateBuyerCreationReviewRequest === undefined) {
      throw new runtime.RequiredError('updateBuyerCreationReviewRequest','Required parameter requestParameters.updateBuyerCreationReviewRequest was null or undefined when calling updateBuyerCreationReview.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/creations/{format}/{id}/review`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerCreationReviewRequestToJSON(requestParameters.updateBuyerCreationReviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBuyerCreationReviewResponseFromJSON(jsonValue));
  }

  /**
   * Only a buyer of it may review it (a bought copy, or a pack that held the card). One review per creation; a second call replaces it. The comment is moderated.
   * Review a creation you bought (or change your review): 1-5 stars and an optional comment.
   */
  async updateBuyerCreationReview(requestParameters: UpdateBuyerCreationReviewOperationRequest, initOverrides?: RequestInit): Promise<UpdateBuyerCreationReviewResponse> {
    const response = await this.updateBuyerCreationReviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replaces the stars and comment; detailed ratings you omit stay as they were.
   * Revise feedback you left, within 60 days.
   */
  async updateBuyerFeedbackRaw(requestParameters: UpdateBuyerFeedbackOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerFeedback.');
    }

    if (requestParameters.updateBuyerFeedbackRequest === null || requestParameters.updateBuyerFeedbackRequest === undefined) {
      throw new runtime.RequiredError('updateBuyerFeedbackRequest','Required parameter requestParameters.updateBuyerFeedbackRequest was null or undefined when calling updateBuyerFeedback.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/feedback/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerFeedbackRequestToJSON(requestParameters.updateBuyerFeedbackRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Replaces the stars and comment; detailed ratings you omit stay as they were.
   * Revise feedback you left, within 60 days.
   */
  async updateBuyerFeedback(requestParameters: UpdateBuyerFeedbackOperationRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.updateBuyerFeedbackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who may walk in (privacy), the lighting (theme), wallpaper/floor/mood decor and whether visitors see your vault wall values.
   */
  async updateBuyerHomeRaw(requestParameters: UpdateBuyerHomeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerHomeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerHomeRequestToJSON(requestParameters.updateBuyerHomeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerHomeResponseFromJSON(jsonValue));
  }

  /**
   * Who may walk in (privacy), the lighting (theme), wallpaper/floor/mood decor and whether visitors see your vault wall values.
   */
  async updateBuyerHome(requestParameters: UpdateBuyerHomeOperationRequest = {}, initOverrides?: RequestInit): Promise<BuyerHomeResponse> {
    const response = await this.updateBuyerHomeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set your co-builders (friends only, at most 4).
   */
  async updateBuyerHomeBuilderRaw(requestParameters: UpdateBuyerHomeBuilderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerHomeBuildersResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home/builders`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerHomeBuilderRequestToJSON(requestParameters.updateBuyerHomeBuilderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerHomeBuildersResponseFromJSON(jsonValue));
  }

  /**
   * Set your co-builders (friends only, at most 4).
   */
  async updateBuyerHomeBuilder(requestParameters: UpdateBuyerHomeBuilderOperationRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerHomeBuildersResponse> {
    const response = await this.updateBuyerHomeBuilderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Arrange your home: the whole layout, checked against what you own.
   */
  async updateBuyerHomeLayoutRaw(requestParameters: UpdateBuyerHomeLayoutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerHomeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home/layout`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerHomeLayoutRequestToJSON(requestParameters.updateBuyerHomeLayoutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerHomeResponseFromJSON(jsonValue));
  }

  /**
   * Arrange your home: the whole layout, checked against what you own.
   */
  async updateBuyerHomeLayout(requestParameters: UpdateBuyerHomeLayoutOperationRequest = {}, initOverrides?: RequestInit): Promise<BuyerHomeResponse> {
    const response = await this.updateBuyerHomeLayoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Walk one of your pets with you in the world, or none (kind: null). Only a pet you have earned.
   */
  async updateBuyerHomePetActiveRaw(requestParameters: UpdateBuyerHomePetActiveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBuyerHomePetActiveResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/home/pets/active`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerHomePetActiveRequestToJSON(requestParameters.updateBuyerHomePetActiveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBuyerHomePetActiveResponseFromJSON(jsonValue));
  }

  /**
   * Walk one of your pets with you in the world, or none (kind: null). Only a pet you have earned.
   */
  async updateBuyerHomePetActive(requestParameters: UpdateBuyerHomePetActiveOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateBuyerHomePetActiveResponse> {
    const response = await this.updateBuyerHomePetActiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pause, resume or stop a hunt.
   */
  async updateBuyerHuntRaw(requestParameters: UpdateBuyerHuntRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerHunt.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/hunts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Pause, resume or stop a hunt.
   */
  async updateBuyerHunt(requestParameters: UpdateBuyerHuntRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.updateBuyerHuntRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The default is the card express checkout offers first. Only your own saved card: any other id is a 404.
   * Make one of your saved cards the default.
   */
  async updateBuyerPaymentMethodDefaultRaw(requestParameters: UpdateBuyerPaymentMethodDefaultRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBuyerPaymentMethodDefaultResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerPaymentMethodDefault.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/payment-methods/{id}/default`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBuyerPaymentMethodDefaultResponseFromJSON(jsonValue));
  }

  /**
   * The default is the card express checkout offers first. Only your own saved card: any other id is a 404.
   * Make one of your saved cards the default.
   */
  async updateBuyerPaymentMethodDefault(requestParameters: UpdateBuyerPaymentMethodDefaultRequest, initOverrides?: RequestInit): Promise<UpdateBuyerPaymentMethodDefaultResponse> {
    const response = await this.updateBuyerPaymentMethodDefaultRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Write your owner story (280 characters); it travels with the item if you resell it.
   */
  async updateBuyerPurchaseStoryRaw(requestParameters: UpdateBuyerPurchaseStoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerPurchaseStory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/purchases/{id}/story`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Write your owner story (280 characters); it travels with the item if you resell it.
   */
  async updateBuyerPurchaseStory(requestParameters: UpdateBuyerPurchaseStoryRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.updateBuyerPurchaseStoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a registry: title, kind, date, message, ship-to address.
   */
  async updateBuyerRegistryRaw(requestParameters: UpdateBuyerRegistryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerRegistryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerRegistry.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerRegistryRequestToJSON(requestParameters.createBuyerRegistryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerRegistryResponseFromJSON(jsonValue));
  }

  /**
   * Edit a registry: title, kind, date, message, ship-to address.
   */
  async updateBuyerRegistry(requestParameters: UpdateBuyerRegistryRequest, initOverrides?: RequestInit): Promise<BuyerRegistryResponse> {
    const response = await this.updateBuyerRegistryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * How many of an item you want (1–50).
   */
  async updateBuyerRegistryItemRaw(requestParameters: UpdateBuyerRegistryItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBuyerRegistryItemResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerRegistryItem.');
    }

    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling updateBuyerRegistryItem.');
    }

    if (requestParameters.updateBuyerRegistryItemRequest === null || requestParameters.updateBuyerRegistryItemRequest === undefined) {
      throw new runtime.RequiredError('updateBuyerRegistryItemRequest','Required parameter requestParameters.updateBuyerRegistryItemRequest was null or undefined when calling updateBuyerRegistryItem.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/registries/{id}/items/{platformListingId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerRegistryItemRequestToJSON(requestParameters.updateBuyerRegistryItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBuyerRegistryItemResponseFromJSON(jsonValue));
  }

  /**
   * How many of an item you want (1–50).
   */
  async updateBuyerRegistryItem(requestParameters: UpdateBuyerRegistryItemOperationRequest, initOverrides?: RequestInit): Promise<UpdateBuyerRegistryItemResponse> {
    const response = await this.updateBuyerRegistryItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pause, resume, skip the next delivery, change the interval, or cancel.
   */
  async updateBuyerSubscriptionRaw(requestParameters: UpdateBuyerSubscriptionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerSubscription.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/subscriptions/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerResponseFromJSON(jsonValue));
  }

  /**
   * Pause, resume, skip the next delivery, change the interval, or cancel.
   */
  async updateBuyerSubscription(requestParameters: UpdateBuyerSubscriptionRequest, initOverrides?: RequestInit): Promise<BuyerResponse> {
    const response = await this.updateBuyerSubscriptionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the PO reference for one seller\'s group of your cart: { sellerUserId, poReference } (empty clears it).
   */
  async updateBuyerWholesaleCartPoRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBuyerWholesaleCartPoResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/cart/po`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBuyerWholesaleCartPoResponseFromJSON(jsonValue));
  }

  /**
   * Set the PO reference for one seller\'s group of your cart: { sellerUserId, poReference } (empty clears it).
   */
  async updateBuyerWholesaleCartPo(initOverrides?: RequestInit): Promise<UpdateBuyerWholesaleCartPoResponse> {
    const response = await this.updateBuyerWholesaleCartPoRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rename an order sheet, change its PO reference or note, or replace its lines.
   */
  async updateBuyerWholesaleOrderSheetRaw(requestParameters: UpdateBuyerWholesaleOrderSheetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BuyerWholesaleOrderSheetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerWholesaleOrderSheet.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wholesale/order-sheets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BuyerWholesaleOrderSheetResponseFromJSON(jsonValue));
  }

  /**
   * Rename an order sheet, change its PO reference or note, or replace its lines.
   */
  async updateBuyerWholesaleOrderSheet(requestParameters: UpdateBuyerWholesaleOrderSheetRequest, initOverrides?: RequestInit): Promise<BuyerWholesaleOrderSheetResponse> {
    const response = await this.updateBuyerWholesaleOrderSheetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A public list can be opened by anyone holding its share link; making it private again stops that link working.
   * Rename a wishlist, or make it public / private.
   */
  async updateBuyerWishlistRaw(requestParameters: UpdateBuyerWishlistOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBuyerWishlistResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerWishlist.');
    }

    if (requestParameters.updateBuyerWishlistRequest === null || requestParameters.updateBuyerWishlistRequest === undefined) {
      throw new runtime.RequiredError('updateBuyerWishlistRequest','Required parameter requestParameters.updateBuyerWishlistRequest was null or undefined when calling updateBuyerWishlist.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/wishlists/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerWishlistRequestToJSON(requestParameters.updateBuyerWishlistRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBuyerWishlistResponseFromJSON(jsonValue));
  }

  /**
   * A public list can be opened by anyone holding its share link; making it private again stops that link working.
   * Rename a wishlist, or make it public / private.
   */
  async updateBuyerWishlist(requestParameters: UpdateBuyerWishlistOperationRequest, initOverrides?: RequestInit): Promise<UpdateBuyerWishlistResponse> {
    const response = await this.updateBuyerWishlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum DeleteBuyerCreationReviewFormatEnum {
  Wearable = 'wearable',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card'
}
export enum GetBuyerCreationFormatEnum {
  Wearable = 'wearable',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card'
}
export enum GetBuyerMarketPurchaseOptionConditionEnum {
  Ds = 'DS',
  Vnds = 'VNDS',
  Used = 'Used'
}
export enum ListBuyerAuctionsTabEnum {
  Bidding = 'bidding',
  Won = 'won',
  Lost = 'lost'
}
export enum ListBuyerCasesStatusEnum {
  Open = 'open',
  Closed = 'closed',
  All = 'all'
}
export enum ListBuyerCashbackStatusEnum {
  Pending = 'pending',
  Confirmed = 'confirmed',
  Rejected = 'rejected',
  Paid = 'paid',
  Expired = 'expired'
}
export enum ListBuyerHotspotsTargetTypeEnum {
  Story = 'story',
  Collection = 'collection',
  StoryV1 = 'story_v1'
}
export enum ListBuyerOffersAwaitingBuyerEnum {
  True = 'true',
  False = 'false'
}
export enum ListBuyerStoreListingsSortEnum {
  Title = 'title',
  Newest = 'newest',
  Popular = 'popular',
  PriceAsc = 'price_asc',
  PriceDesc = 'price_desc'
}
export enum UpdateBuyerCreationReviewFormatEnum {
  Wearable = 'wearable',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card'
}
