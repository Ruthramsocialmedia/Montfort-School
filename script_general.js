(function(){
var translateObjs = {};
function trans(a, b) {
    var c = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
    return translateObjs[c[0x0]] = c, '';
}
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.'), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a]);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this), e['call'](this);
                };
            m['bind']('begin', n, this);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"watermark":false,"scrollBarMargin":2,"id":"rootPlayer","propagateClick":false,"backgroundColor":["#FFFFFF"],"data":{"history":{},"locales":{"en":"locale/en.txt"},"textToSpeechConfig":{"pitch":1,"speechOnInfoWindow":false,"volume":1,"stopBackgroundAudio":false,"speechOnTooltip":false,"rate":1,"speechOnQuizQuestion":false},"displayTooltipInTouchScreens":true,"defaultLocale":"en","name":"Player765"},"start":"this.init()","gap":10,"scripts":{"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"getComponentByName":TDV.Tour.Script.getComponentByName,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"clone":TDV.Tour.Script.clone,"enableVR":TDV.Tour.Script.enableVR,"getKey":TDV.Tour.Script.getKey,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"quizStart":TDV.Tour.Script.quizStart,"openLink":TDV.Tour.Script.openLink,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"downloadFile":TDV.Tour.Script.downloadFile,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"getMediaByName":TDV.Tour.Script.getMediaByName,"resumePlayers":TDV.Tour.Script.resumePlayers,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"getPixels":TDV.Tour.Script.getPixels,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"executeJS":TDV.Tour.Script.executeJS,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"textToSpeech":TDV.Tour.Script.textToSpeech,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"cloneGeneric":TDV.Tour.Script.cloneGeneric,"mixObject":TDV.Tour.Script.mixObject,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"cloneBindings":TDV.Tour.Script.cloneBindings,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"createTween":TDV.Tour.Script.createTween,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"getOverlays":TDV.Tour.Script.getOverlays,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"quizFinish":TDV.Tour.Script.quizFinish,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"init":TDV.Tour.Script.init,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"playAudioList":TDV.Tour.Script.playAudioList,"showWindow":TDV.Tour.Script.showWindow,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"setMapLocation":TDV.Tour.Script.setMapLocation,"getMainViewer":TDV.Tour.Script.getMainViewer,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"quizShowScore":TDV.Tour.Script.quizShowScore,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"showPopupImage":TDV.Tour.Script.showPopupImage,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"toggleVR":TDV.Tour.Script.toggleVR,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"initAnalytics":TDV.Tour.Script.initAnalytics,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"historyGoForward":TDV.Tour.Script.historyGoForward,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"disableVR":TDV.Tour.Script.disableVR,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"initQuiz":TDV.Tour.Script.initQuiz,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"existsKey":TDV.Tour.Script.existsKey,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"isPanorama":TDV.Tour.Script.isPanorama,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"setValue":TDV.Tour.Script.setValue,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"unregisterKey":TDV.Tour.Script.unregisterKey,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"shareSocial":TDV.Tour.Script.shareSocial,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"registerKey":TDV.Tour.Script.registerKey,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"historyGoBack":TDV.Tour.Script.historyGoBack,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"translate":TDV.Tour.Script.translate,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"setLocale":TDV.Tour.Script.setLocale,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"startMeasurement":TDV.Tour.Script.startMeasurement,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia},"scrollBarColor":"#000000","backgroundColorRatios":[0],"layout":"absolute","width":"100%","height":"100%","defaultMenu":["fullscreen","mute","rotation"],"class":"Player","hash": "bba7d07754026df149852c57cb0db2fd93fbf1d194f983cf6706fea8a3ca08c8", "definitions": [{"keepModel3DLoadedWithoutLocation":true,"aaEnabled":true,"mouseControlMode":"drag_rotation","viewerArea":"this.MainViewer","class":"PanoramaPlayer","displayPlaybackBar":true,"arrowKeysAction":"translate","id":"MainViewerPanoramaPlayer","touchControlMode":"drag_rotation"},{"enterPointingToHorizon":true,"initialSequence":"this.sequence_DA14DE18_C9F9_F547_41DA_AAF60CCDAAC0","id":"panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44_camera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera"},{"hfovMax":130,"id":"panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44","hfov":360,"vfov":180,"class":"Panorama","frames":[{"cube":{"class":"ImageResource","levels":[{"height":1536,"url":"media/panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44_0/{face}/0/{row}_{column}.webp","width":9216,"colCount":18,"tags":"ondemand","class":"TiledImageResourceLevel","rowCount":3},{"height":1024,"url":"media/panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44_0/{face}/1/{row}_{column}.webp","width":6144,"colCount":12,"tags":"ondemand","class":"TiledImageResourceLevel","rowCount":2}]},"class":"CubicPanoramaFrame","thumbnailUrl":"media/panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44_t.webp"}],"hfovMin":"150%","thumbnailUrl":"media/panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44_t.webp","label":trans('panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44.label'),"data":{"label":"Pano 1"}},{"enterPointingToHorizon":true,"initialSequence":"this.sequence_DA149E18_C9F9_F547_41D2_542582C66079","id":"panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14_camera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera"},{"hfovMax":130,"id":"panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14","hfov":360,"vfov":180,"class":"Panorama","frames":[{"cube":{"class":"ImageResource","levels":[{"height":1536,"url":"media/panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14_0/{face}/0/{row}_{column}.webp","width":9216,"colCount":18,"tags":"ondemand","class":"TiledImageResourceLevel","rowCount":3},{"height":1024,"url":"media/panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14_0/{face}/1/{row}_{column}.webp","width":6144,"colCount":12,"tags":"ondemand","class":"TiledImageResourceLevel","rowCount":2}]},"class":"CubicPanoramaFrame","thumbnailUrl":"media/panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14_t.webp"}],"hfovMin":"150%","thumbnailUrl":"media/panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14_t.webp","label":trans('panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14.label'),"data":{"label":"Pano 3"}},{"enterPointingToHorizon":true,"initialSequence":"this.sequence_DA14FE18_C9F9_F547_41C1_4A02D62C426E","id":"panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA_camera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera"},{"id":"mainPlayList","items":[{"camera":"this.panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44_camera","media":"this.panorama_DA4BF1FC_C9F9_EEBF_41D9_871691B9AF44","player":"this.MainViewerPanoramaPlayer","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA_camera","media":"this.panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA","player":"this.MainViewerPanoramaPlayer","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 2)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14_camera","media":"this.panorama_DA141A16_C9F9_FD4B_41C8_DC552C3A4F14","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer","begin":"this.setEndToItemIndex(this.mainPlayList, 2, 0)","class":"PanoramaPlayListItem"}],"class":"PlayList"},{"toolTipBackgroundColor":"#F6F6F6","playbackBarHeadHeight":15,"playbackBarHeadShadowColor":"#000000","playbackBarProgressBackgroundColorRatios":[0],"subtitlesTextShadowOpacity":1,"playbackBarHeadBorderSize":0,"playbackBarHeadBackgroundColorRatios":[0,1],"vrPointerColor":"#FFFFFF","subtitlesBackgroundOpacity":0.2,"progressBarBackgroundColor":["#3399FF"],"toolTipPaddingTop":4,"playbackBarBorderColor":"#FFFFFF","playbackBarBackgroundOpacity":1,"subtitlesTop":0,"toolTipPaddingRight":6,"playbackBarBorderRadius":0,"subtitlesFontFamily":"Arial","toolTipFontSize":"1.11vmin","playbackBarProgressBorderColor":"#000000","playbackBarHeadShadow":true,"progressBorderColor":"#000000","toolTipFontFamily":"Arial","subtitlesBorderColor":"#FFFFFF","firstTransitionDuration":0,"vrPointerSelectionTime":2000,"surfaceReticleSelectionColor":"#FFFFFF","progressBackgroundColor":["#000000"],"playbackBarHeadBackgroundColor":["#111111","#666666"],"playbackBarHeadBorderRadius":0,"toolTipBorderColor":"#767676","vrThumbstickRotationStep":20,"subtitlesFontColor":"#FFFFFF","toolTipFontColor":"#606060","playbackBarHeadBorderColor":"#000000","playbackBarBottom":5,"toolTipTextShadowColor":"#000000","playbackBarBorderSize":0,"progressBottom":10,"minWidth":100,"minHeight":50,"progressHeight":2,"toolTipShadowColor":"#333138","playbackBarBackgroundColor":["#FFFFFF"],"data":{"name":"Main Viewer"},"playbackBarHeight":10,"progressBorderSize":0,"progressBarBorderRadius":2,"id":"MainViewer","subtitlesTextShadowHorizontalLength":1,"propagateClick":false,"progressBarBorderSize":0,"subtitlesGap":0,"subtitlesTextShadowColor":"#000000","playbackBarHeadWidth":6,"subtitlesBackgroundColor":"#000000","playbackBarProgressBorderSize":0,"progressBorderRadius":2,"playbackBarBackgroundColorDirection":"vertical","subtitlesTextShadowVerticalLength":1,"progressBackgroundColorRatios":[0],"playbackBarRight":0,"progressRight":"33%","toolTipPaddingBottom":4,"progressOpacity":0.7,"subtitlesFontSize":"3vmin","playbackBarProgressBorderRadius":0,"progressBarBackgroundColorDirection":"horizontal","playbackBarProgressBackgroundColor":["#3399FF"],"progressBarBorderColor":"#000000","vrPointerSelectionColor":"#FF6600","height":"100%","progressLeft":"33%","playbackBarHeadShadowBlurRadius":3,"progressBarBackgroundColorRatios":[0],"toolTipPaddingLeft":6,"playbackBarHeadShadowOpacity":0.7,"surfaceReticleColor":"#FFFFFF","subtitlesBottom":50,"class":"ViewerArea","playbackBarLeft":0,"width":"100%"},{"hfovMax":130,"id":"panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA","hfov":360,"vfov":180,"class":"Panorama","frames":[{"cube":{"class":"ImageResource","levels":[{"height":1536,"url":"media/panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA_0/{face}/0/{row}_{column}.webp","width":9216,"colCount":18,"tags":"ondemand","class":"TiledImageResourceLevel","rowCount":3},{"height":1024,"url":"media/panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA_0/{face}/1/{row}_{column}.webp","width":6144,"colCount":12,"tags":"ondemand","class":"TiledImageResourceLevel","rowCount":2}]},"class":"CubicPanoramaFrame","thumbnailUrl":"media/panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA_t.webp"}],"hfovMin":"150%","thumbnailUrl":"media/panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA_t.webp","label":trans('panorama_DA14862F_C9F9_F558_41E5_41B59F4EC9EA.label'),"data":{"label":"Pano 2"}},{"movements":[{"yawDelta":18.5,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in"},{"yawDelta":323,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement"},{"yawDelta":18.5,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out"}],"id":"sequence_DA14DE18_C9F9_F547_41DA_AAF60CCDAAC0","class":"PanoramaCameraSequence"},{"movements":[{"yawDelta":18.5,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in"},{"yawDelta":323,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement"},{"yawDelta":18.5,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out"}],"id":"sequence_DA149E18_C9F9_F547_41D2_542582C66079","class":"PanoramaCameraSequence"},{"movements":[{"yawDelta":18.5,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in"},{"yawDelta":323,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement"},{"yawDelta":18.5,"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out"}],"id":"sequence_DA14FE18_C9F9_F547_41C1_4A02D62C426E","class":"PanoramaCameraSequence"}],"children":["this.MainViewer"],"minWidth":0,"minHeight":0};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    var a = {};
    return this['get']('data')['translateObjs'] = translateObjs, a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2025.1.38, Wed Oct 22 2025