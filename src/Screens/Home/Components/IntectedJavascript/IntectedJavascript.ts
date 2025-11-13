// Dummy Backup for webview

import React, { useEffect, useRef, useState } from 'react'
import WebView from 'react-native-webview';
import BoardToast from '../../../Components/BoardToast';
import { Dimensions, Text, View } from 'react-native';
import { FetchVideosAction } from '../../../Api/Routes/FetchVideos/FetchVideos';
import LoadingScreen from '../../../Components/LoadingScreen';
import TimerBoardToast from '../../../Components/TimerBoardToast';
import { useSelector } from 'react-redux';
// import intectedJavascript from './IntectedJavascript/IntectedJavascript';
import type { RootState } from '../../../../Redux/Store';

interface YoutubeData {
    youtube_link:string|"yes", // yes
    subscribe_channel:string,
    add_skip:string|number,
    budget:string|number,
    comment:string|object,
    traffic_soure:string,
    video_like:string|"yes", // yes
    view_duration:string|number,
    title:string,
    isBoostup:boolean
}


const WebviewComponent = ({callback}:{callback:()=>void}) => {
    const [msg,setmsg] = useState('')
    const webViewRef = useRef(null)
    const [refresh,refreshData] = useState<boolean>(false)
    const [youtubeData,setyoutubeData] = useState<YoutubeData>({youtube_link:"",subscribe_channel:"",add_skip:"",budget:"",comment:"",traffic_soure:"",video_like:"",view_duration:0,title:"",isBoostup:false})
    const [timer,setTimer] = useState<number>(0)
    const {worker,is_boostup} = useSelector((i:RootState)=>i.SettingsSlice)
    
    const errorHandler = (syntheticEvent:any) => {
        const { nativeEvent } = syntheticEvent;
        console.error('Error is ==>: ', nativeEvent);
    }

    // console.log(data.subscribe_channel)

    const intectedJavascript = (data:YoutubeData)=>{
        // console.log('intectedJavascript ==>',data.youtube_link)
        return `
           (function() {
                 // check user is loggedin Exist 
                const isUrlExist = 'youtube.com/watch?';
                const currentUrl = window.location.href;
                const redirectUrl = 'https://accounts.google.com/ServiceLogin?service=youtube&continue=${data.youtube_link}';
                const subscribe_channel = '${data.subscribe_channel}';
                const video_like = '${data.video_like}';
                const isBoostup = '${data.isBoostup}';

                setTimeout(()=>{
                const isLoggedIn = document.querySelectorAll('.icon-avatar_logged_out')
                if(isLoggedIn.length > 0 && currentUrl.includes(isUrlExist)){
                       if(!currentUrl.includes('accounts.google.com')){
                            console.log("Initial Login...")
                            window.location.href = redirectUrl;
                        }
                    }
                },3000)

            // Typing Search
            if(currentUrl === 'https://m.youtube.com/'){
                const searchBtn = document.querySelector(".mobile-topbar-header-content.non-search-mode button");
                if (searchBtn) {
                    setTimeout(()=>{
                    // click on search btn
                    searchBtn.click();
                        setTimeout(()=>{
                            const searchInput = document.querySelector(".ytSearchboxComponentInputBox input[name='search_query']");
                            // Typing
                            if(searchInput){
                                console.log("Typing...");
                                searchInput.focus();
                                searchInput.value = ""; // Clear the input field
                                const text = "${data.title.toString()}"; // The text to type
                                searchInput.value = text; // Add one character at a time
                                // Click to Search
                                setTimeout(()=>{
                                    const searchClickBtn = document.querySelector("yt-searchbox .ytSearchboxComponentSearchButton");
                                    if(searchClickBtn){
                                        console.log("Searching...")
                                        searchClickBtn.click();
                                    }
                                },2000)
                            }
                        },2000)
                    },2000)
                }
            }


            // if Youtube Search Page
            if (currentUrl.includes('youtube.com/results')) {
                console.log("Matching")
                setTimeout(() => {
                const searchBtn = document.querySelector(".mobile-topbar-header-content.non-search-mode button");
                const searchInput = document.querySelector(".ytSearchboxComponentInputBox input[name='search_query']");
                
                if (searchBtn) {
                    searchBtn.click();
                }

                setTimeout(() => {
                    if (searchInput) {
                        console.log("Typing...");
                        searchInput.focus();
                        // animation type
                        searchInput.value = ""; // Clear the input field
                        const text = "${data.title.toString()}"; // The text to type
                        const youtube_link = "${data.youtube_link}" // youtube Url

                        // Typing
                        console.log("Typing...")
                        searchInput.value = text; // Add one character at a time

                        setTimeout(()=>{
                            // Typing completed
                            console.log("Initiating Search...");
                            const searchClickBtn = document.querySelector("yt-searchbox .ytSearchboxComponentSearchButton");
                            if (searchClickBtn) {
                                searchClickBtn.click(); // Trigger the search button click
                                setTimeout(()=>{
                                    // Find Video and Click
                                    const urlParams = new URLSearchParams(new URL(youtube_link).search);
                                    const myYouTubeLink = urlParams.get('v'); // Extract the value of the 'v' parameter

                                    // Select all the target elements
                                    const targetAll = document.querySelectorAll('ytm-search ytm-item-section-renderer ytm-video-with-context-renderer');

                                    const targetElement = Array.from(targetAll).find(item => {
                                    const anchor = item.querySelector('a'); // Find the anchor tag inside the item
                                    return anchor && anchor.href.includes('?v='+myYouTubeLink) ;
                                    });

                                    if (targetElement) {
                                        targetElement.querySelector("a").click();
                                    }else{
                                        console.log("Direct Playing...")
                                        window.location.href = youtube_link;
                                    }                                    
                                },3000)
                        }
                        },3000)
                           

                    }
                }, 3000);
                }, 2000);
        }


             //  if Video This is Video Page
             if(currentUrl.includes(isUrlExist)) {
                console.log("Calculating Video Duration...");
                console.log("Playing...")
                // Subscribe
                if(subscribe_channel === "yes"){
                    // subscribe if not subscribe
                    setTimeout(()=>{
                        const subscribebtn = document.querySelector('.is-not-subscribed button')
                        if(subscribebtn){
                            console.log("Initiating Subscribe...")
                            document.querySelector('.is-not-subscribed button').click();
                        }
                    },[4000])
                }

                // Like
                if(video_like === "yes"){
                    setTimeout(() => {
                        const subscribebtn = document.querySelector('.YtLikeButtonViewModelHost button');
                        if (subscribebtn) {
                            console.log("Initial Like...");
                            subscribebtn.click(); 
                        }
                    }, 8000); // Correct delay
                }

                // decrease Quality in last 
                setTimeout(()=>{
                    document.querySelector('.icon-button.player-settings-icon').click()
                    // click after popup on
                    setTimeout(()=>{
                        const qualityMenu = document.querySelector('player-settings-menu');
                        if (qualityMenu) {
                            console.log("Menu Found")
                            const childrenArray = Array.from(qualityMenu.children); // Convert HTMLCollection to an array
                            childrenArray.forEach((child) => {
                                if (child.textContent.includes('Quality')) { // Check if the child contains the word "Quality"
                                    child.click();
                                    setTimeout(()=>{
                                        const qualityList = document.querySelectorAll('bottom-sheet-layout yt-list-item-view-model')
                                        qualityList[qualityList.length-2].click()
                                        
                                    },3000)
                                }
                            });
                        }

                    },2000)
                },16000)


                // Autoplay Button Off
                if(isBoostup){
                    setTimeout(()=>{
                        const autoplayBtnDetected = document.querySelector('player-autonav-toggle.ytwPlayerAutonavToggleHost button[aria-pressed="true"]')
                        if(autoplayBtnDetected){
                            console.log("Auto Play Off")
                            autoplayBtnDetected.click()
                        }
                    },20000)
                }

                

                // Ads Skipper
                setInterval(() => {
                    // Check for the "Skip Ads" button
                    const skipButton = document.querySelector('.ytp-ad-skip-button-modern.ytp-button');
                    if (skipButton) {
                        console.log('Ad detected. Skipping...');
                        skipButton.click();
                    }
                }, 2000); // Check every 2 seconds
                
                 // scroll for youtube
              setTimeout(() => {
                setInterval(() => {
                    // Get the viewport height
                    const viewportHeight = window.innerHeight;

                    // Randomly decide whether to scroll up or down
                    const direction = Math.random() > 0.5 ? 1 : -1;

                    // Randomly determine the scroll distance: half page, full page, or more
                    const scrollAmount = direction * (Math.random() * viewportHeight + viewportHeight / 2);

                    // Calculate the new scroll position
                    const newPosition = window.scrollY + scrollAmount;
                    console.log("Scrolling...")
                    // Apply smooth scroll
                    window.scrollTo({
                        top: newPosition,
                        behavior: "smooth"
                    });

                    // Log the scrolling details
                }, Math.floor(Math.random() * 5000) + 2000); // Random interval between 2 and 5 seconds
            }, 30000);
               


                // Auto Video playing
                    setInterval(() => {
                        const videoElement = document.querySelector('video'); // Select the video element
                        // stopped message
                        if(videoElement.paused){
                            console.log("Video Stopped...");
                        }
                        // video play auto
                        if (videoElement && videoElement.paused) {
                            videoElement.muted = true; // Mute Video playback
                            videoElement.play(); // Start video playback
                            console.log("Playing...");
                        }
                    }, 1000);
             }
             // Send console.log output to React Native side
                const originalConsoleLog = console.log;
                console.log = function(message) {
                    originalConsoleLog(message);
                    window.ReactNativeWebView.postMessage(message); // Send message to React Native
                };
            })();
                `
        }


    const handleMessage = (event) => {
        const message = event.nativeEvent.data;
        console.log('Message from WebView: ', message); // Log the message in the terminal
        if(message === "Calculating Video Duration..."){
            setTimer(Number(youtubeData.view_duration));
            callback(true)
        }else{
            if(message === "Initial Login..."){
                callback(false)
                setTimer(0);
            }else{
                setmsg(message)
            }
        }
    };


    useEffect(() => {
        // change video
        if (timer === 2) {
            console.log("Generating New Video...")
            setTimer(0);
            refreshData(!refresh);
            return;
        }
        if(timer > 0){
            const intervalId = setInterval(() => {
                setTimer(prevTimer => prevTimer - 1); // Increment timer by 1 every second
            }, 1000); // Set interval to 1000 ms (1 second)

            return () => clearInterval(intervalId); // Cleanup function to clear the interval on unmount
        }
        
    }, [timer]);




    // fetching
    const fetchVideos = ()=>{
        FetchVideosAction({onSuccess:(res)=>{
            const youtubedata = res.data.campaign_list
            const youtube_link = youtubedata.youtube_link;
            const subscribe_channel = youtubedata.subscribe_channel;
            const add_skip = youtubedata.add_skip;
            const budget = youtubedata.budget;
            const comment = youtubedata.comment;
            const traffic_soure = youtubedata.traffic_soure;
            const video_like = youtubedata.video_like;
            const view_duration = youtubedata.view_duration;
            const title = youtubedata.title;

            // console.log(youtubedata)
            setyoutubeData({youtube_link,subscribe_channel,add_skip,budget,comment,traffic_soure,video_like,view_duration,title,isBoostup:is_boostup})
            setmsg("Searching...")
        },
        onFailed:(err:any)=>{
            setmsg("OOPS Something Wrong")
            console.log("err => ",err)
        }})
    }

    useEffect(()=>{
        setmsg("Searching...")
        setTimeout(() => {
            fetchVideos()
        }, 2000);
    },[refresh]);



  return (
    <View style={{width:Dimensions.get("screen").width,height:Dimensions.get('screen').height-100}}>
        <WebView
        ref={webViewRef}
        source={{ uri:"https://m.youtube.com/" }} 
        // source={{ uri:youtubeData.youtube_link }} 
        style={{ flex:1 }} 
        onLoadProgress={()=><LoadingScreen/>}
        onError={errorHandler}
        onHttpError={errorHandler}
        domStorageEnabled={true}
        thirdPartyCookiesEnabled={true}
        onMessage={handleMessage} // Handle messages from WebView
        injectedJavaScript={intectedJavascript(youtubeData)}
        userAgent='Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1'
        onShouldStartLoadWithRequest={(event) => true}
        />
        {msg && <BoardToast title={msg}/> }
        {timer !== 0 && <TimerBoardToast title={String(timer)}/> }
    </View>
    
  )
}

export default WebviewComponent


