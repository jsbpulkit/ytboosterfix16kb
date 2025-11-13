import React, { useEffect, useRef, useState } from 'react'
import WebView from 'react-native-webview';
import BoardToast from '../../../Components/BoardToast';
import { Dimensions, Text, View } from 'react-native';
import { FetchVideosAction } from '../../../Api/Routes/FetchVideos/FetchVideos';
import LoadingScreen from '../../../Components/LoadingScreen';
import TimerBoardToast from '../../../Components/TimerBoardToast';
import Axios from 'axios';
import { ExtensionFinishAction } from '../../../Api/Routes/Extension/ExtensionAction';
import { useSelector } from 'react-redux';
import { RootState } from '../../../Redux/Store';
// import intectedJavascript from './IntectedJavascript/IntectedJavascript';

interface YoutubeData {
    campaign_id:string,
    youtube_link:string|"yes", // yes
    subscribe_channel:string,
    add_skip:string|number,
    budget:string|number,
    comment:string|object,
    traffic_soure:string,
    video_like:string|"yes", // yes
    view_duration:string|number,
    title:string,
    is_boostup:boolean
}


const WebviewComponent = () => {
    const [msg,setmsg] = useState('')
    const webViewRef = useRef<any|null>(null)
    const [refresh,refreshData] = useState<boolean>(false)
    const {worker,is_boostup} = useSelector((i:RootState)=>i.SettingsSlice)
    const [youtubeData,setyoutubeData] = useState<YoutubeData>({campaign_id:"0",youtube_link:"",subscribe_channel:"",add_skip:"",budget:"",comment:"",traffic_soure:"",video_like:"",view_duration:0,title:"",is_boostup:false})
    const [timer,setTimer] = useState<number>(0)
    
    const errorHandler = (syntheticEvent:any) => {
        const { nativeEvent } = syntheticEvent;
        console.error('Error is ==>: ', nativeEvent);
    }

    // console.log(data.subscribe_channel)

    const handlePageLoad = (syntheticEvent:any) => {
        const { nativeEvent } = syntheticEvent;
        let url = nativeEvent.url;
        

        // if loggedin
        if (url.includes("youtube.com/results?")) {
            
            webViewRef.current.injectJavaScript(`
                // check user is loggedin Exist 
                const currentUrl = window.location.href;
                const redirectUrl = 'https://accounts.google.com/ServiceLogin?service=youtube&continue=${youtubeData.youtube_link}';
                const subscribe_channel = '${youtubeData.subscribe_channel}';
                const youtube_link = "${youtubeData.youtube_link}"
                const is_boostup = "${youtubeData.is_boostup}"


            // if Youtube Search Page
            if(currentUrl.includes("youtube.com/results?")){                
                setTimeout(()=>{
                    console.log("Searching...")
                    // Find Video and Click
                    const urlParams = new URLSearchParams(new URL(youtube_link).search);
                    const myYouTubeLink = urlParams.get('v'); 
                    // Select all the target videos
                    const targetAll = document.querySelectorAll('ytd-search ytd-section-list-renderer ytd-item-section-renderer ytd-video-renderer');

                    const targetElement = Array.from(targetAll).find(item => {
                    const anchor = item.querySelector('a'); // Find the anchor tag inside the item
                    return anchor && anchor.href.includes('?v='+myYouTubeLink) ;
                    });
                    if (targetElement) {
                        console.log("Playing...")
                        let url = new URL(targetElement.querySelector("a").href);
                        if (url.searchParams.has("t")) {
                            url.searchParams.delete("t");
                            window.location.href = url.href;  
                        }else{
                            window.location.href = url.href;  
                        }
                    }else{
                        console.log("Direct Playing...")
                        window.location.href = youtube_link;
                    }     
                },5000)
            }
          `);
        } else if (url.includes("youtube.com/watch?")) {
          webViewRef.current.injectJavaScript(`
             // check user is loggedin Exist 
                const subscribe_channel = '${youtubeData.subscribe_channel}';
                const video_like = '${youtubeData.video_like}';
                const is_boostup = "${youtubeData.is_boostup}"

                console.log("Calculating Video Duration...");
                setTimeout(()=>console.log("Playing..."),2000)
                setTimeout(() => {
                    const video = document.querySelector('video');
                    if (video) {
                        const targetMute = document.querySelector('.ytp-volume-area button[data-title-no-tooltip="Mute"]')
                        if(targetMute){
                            targetMute.click()
                        }
                        video.muted = true // Focus the video element
                        video.focus(); // Focus the video element
                        video.click(); // Play the video
                        console.log("Playing...")
                    }
                }, 2000);

                // increase speed of video    
                if(is_boostup === "true"){           
                setTimeout(()=>{
                    document.querySelector('.ytp-right-controls .ytp-settings-button').click()
                    // click after popup on
                    setTimeout(()=>{
                        const qualityMenu = document.querySelector('.ytp-popup.ytp-settings-menu .ytp-panel-menu');
                        if (qualityMenu) {
                            const childrenArray = Array.from(qualityMenu.children); // Convert HTMLCollection to an array
                            childrenArray.forEach((child) => {
                                if (child.textContent.includes('Playback speed')) { // Check if the child contains the word "Playback Speed"
                                    child.click();
                                    setTimeout(()=>{
                                        const speedList = document.querySelectorAll('.ytp-popup.ytp-settings-menu .ytp-menuitem');
                                        speedList[speedList.length - 1]?.click();
                                        document.querySelector('.ytp-right-controls .ytp-settings-button').click()
                                        console.log("Playing...")
                                    },500)
                                }
                            });
                        }
                    },500)
                },4000)
                }


                // decrease Quality in last 
                setTimeout(()=>{
                    document.querySelector('.ytp-right-controls .ytp-settings-button').click()
                    // click after popup on
                    setTimeout(()=>{
                        const qualityMenu = document.querySelector('.ytp-popup.ytp-settings-menu .ytp-panel-menu');
                        if (qualityMenu) {
                            console.log("Quality Changing")
                            const childrenArray = Array.from(qualityMenu.children); // Convert HTMLCollection to an array
                            childrenArray.forEach((child) => {
                                if (child.textContent.includes('Quality')) { // Check if the child contains the word "Quality"
                                    child.click();
                                    setTimeout(()=>{
                                        const qualityList = document.querySelectorAll('.ytp-popup.ytp-settings-menu .ytp-menuitem')
                                        qualityList[qualityList.length-2]?.click()
                                        console.log("Playing...")
                                    },500)
                                }
                            });
                        }
                    },500)
                },8000)

                // Autoplay Button Off
                setTimeout(()=>{
                    const autoplayBtnDetected = document.querySelector('.ytp-right-controls div[aria-checked="true"]')
                    if(autoplayBtnDetected){
                        console.log("Auto Play Off")
                        autoplayBtnDetected.click()
                        console.log("Playing...")
                    }
                },10000)
                
                // Subscribe
                if(subscribe_channel === "yes"){
                    // subscribe if not subscribe
                    setTimeout(()=>{
                        const subscribebtn = document.querySelector('ytd-subscribe-button-renderer yt-button-shape[invisible] button')
                        if(!subscribebtn){
                            console.log("Initiating Subscribe...")
                            document.querySelector('ytd-subscribe-button-renderer yt-button-shape button').click();
                            console.log("Playing...")
                        }
                    },11000)
                }

                // Like
                if(video_like === "yes"){
                    setTimeout(() => {
                        const subscribebtn = document.querySelector('#top-level-buttons-computed .ytLikeButtonViewModelHost button[aria-pressed="false"]');
                        if (subscribebtn) {
                            console.log("Initial Like...");
                            subscribebtn.click(); 
                            console.log("Playing...")
                        }
                    }, 12000); // Correct delay
                }


                // Comments
                setTimeout(() => {
                    const commentbtn = document.querySelector('ytm-comments-entry-point-header-renderer button');
                    if (commentbtn) {
                        console.log("Scrolling Comments...");
                        commentbtn.click(); 
                        setTimeout(() => {
                            const commentbtn = document.querySelector('ytm-engagement-panel ytm-button-renderer button');
                            if (commentbtn) {
                                console.log("Playing...");
                                commentbtn.click(); 
                            }
                        }, 4000); // Correct delay
                    }
                }, 14000); // Correct delay

               
                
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
            }, 40000);
               


             // Ads Skipper
               function setupAdSkip(delay = 1, boosterStatus = false) {
                let checkboosterStatus = false;
                const checkAdSkipButton = setInterval(() => {

                const skipButton = document.querySelector(".ytp-skip-ad-button, .ytp-ad-skip-button-modern");
                const adPlaying = document.querySelector(".ad-showing.ad-interrupting video");

                if (skipButton) {

                    setTimeout(() => {
                        adSkipperScript();

                        if (boosterStatus && !checkboosterStatus) {
                            checkboosterStatus = true;
                        }
                    }, delay * 500);

                    clearInterval(checkAdSkipButton);
                } 
                else if (adPlaying) {
                    console.log("⏩ Skipping Ad via video time...");
                    adPlaying.currentTime = adPlaying.duration - 1; // Jump to end of ad
                }
                else {
                    checkboosterStatus = true;
                }
            }, 500);
                }

                function adSkipperScript() {
                    console.log("Ad Skipping...");

                    const defined = (v) => v !== null && v !== undefined;

                    // 🔴 More aggressive click simulation
                    const clickSkipButton = () => {
                        const skipButton = document.querySelector(".ytp-skip-ad-button, .ytp-ad-skip-button-modern");

                        if (defined(skipButton)) {
                            skipButton.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
                            console.log("Playing...");
                            return true;
                        }
                        return false;
                    };

                    const stopYoutubeAd = () => {
                        const adElement = document.querySelector(".ad-showing.ad-interrupting video");

                        if (adElement && adElement.readyState >= 3) {
                            adElement.currentTime = adElement.duration - 1; // Fast forward ad
                        }

                        clickSkipButton();
                    };

                    stopYoutubeAd();
                }

                // 🔥 Automatically run every second
                setInterval(setupAdSkip, 1000);


                // auto play if stopped
                    setInterval(() => {
                        const videoElement = document.querySelector('video'); // Select the video element
                        // stopped message
                        if(videoElement.paused){
                            console.log("Video Stopped...");
                        }
                        // video play auto
                        if (videoElement && videoElement.paused) {
                            videoElement.muted = true // Start video playback
                            videoElement.focus(); // Start video playback
                            videoElement.play(); // Start video playback
                            console.log("Playing...");
                        }
                    }, 1000);
            
          `);
        }
      };

    const intectedJavascript = (data:YoutubeData)=>{
        // console.log('intectedJavascript ==>',data.youtube_link)
        return `
           (function() {            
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
        }else{
            if(message === "Initial Login..."){
                setmsg(message)
                setTimer(0);
            }else{
                setmsg(message);
            }
        }
    };


    useEffect(() => {
        // change video
        if (timer === 2) {
            setmsg("Searching...")
            setTimer(0);
            refreshData(!refresh);
            ExtensionFinishAction({campaign_id:youtubeData.campaign_id})
            return;
        }
        if(timer > 0){
            const intervalId = setInterval(() => {
                setTimer(prevTimer => prevTimer - 1); // Increment timer by 1 every second
            }, is_boostup ? 500 : 1000); // Set interval to 1000 ms (1 second)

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
            const id = res.data.campaign_list.id

            
            // console.log(youtubedata)
            setyoutubeData({campaign_id:id,youtube_link,subscribe_channel,add_skip,budget,comment,traffic_soure,video_like,view_duration,title,is_boostup})
            setmsg("Searching...")
        },
        onFailed:(err)=>{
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
        source={{ uri:`https://youtube.com/results?search_query=${youtubeData.title}` }} 
        style={{ flex:1 }} 
        onLoad={handlePageLoad}
        onLoadProgress={()=><LoadingScreen/>}
        onError={errorHandler}
        onHttpError={errorHandler}
        domStorageEnabled={true}
        thirdPartyCookiesEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        startInLoadingState={true}
        onMessage={handleMessage} // Handle messages from WebView
        injectedJavaScript={intectedJavascript(youtubeData)}
        userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"
        onShouldStartLoadWithRequest={(event) => true}
        />
        {msg && <BoardToast title={msg}/> }
        {timer !== 0 && <TimerBoardToast title={String(timer)}/> }
    </View>
    
  )
}

export default WebviewComponent


