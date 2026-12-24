# 音樂系統

在語音頻道裡播放音樂，支援關鍵字搜尋與音樂連結。

## 功能

* 使用關鍵字搜尋，或貼上支援的音樂連結播放
* 查看目前播放的歌曲、播放器資訊與播放歷史
* 管理等待播放的隊列、跳過歌曲、隨機排序
* 調整此伺服器的音樂播放音量
* 可將目前播放的歌曲顯示在機器人狀態上

## 指令

### /music play

使用關鍵字或支援的音樂連結播放歌曲。

使用方式：

/music play <keyword or url>

參數：

* `<keyword or url>`：要播放的歌曲名稱關鍵字，或支援的音樂連結

範例：

/music play 夜に駆ける

### /music nowplaying

查看目前播放歌曲的詳細資訊。

### /music queue

查看並管理等待播放的歌曲。

### /music skip

跳過目前歌曲，播放隊列中的下一首歌曲。

### /music shuffle

隨機排列目前隊列中的歌曲順序。

### /music volume

調整此伺服器的音樂播放音量。

使用方式：

/music volume

音量大小請依 Discord 介面上的欄位提示輸入。

### /music playback-history

查看此伺服器最近播放過的歌曲。

### /music info

查看目前音樂播放器的詳細資訊。

### /music disconnect

讓機器人離開目前的語音頻道。

### /music presence-playback

在機器人狀態顯示目前播放的歌曲。

## 注意事項

* 請先加入語音頻道再使用播放功能。
* 部分歌曲可能因為來源限制而無法播放。
