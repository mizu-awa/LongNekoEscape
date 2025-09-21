var my =
{
	/* 獲得時のイベント？ */
	get: function()
	{
		
	},
	
	/* ウィンドウを開いたときのイベント？ */
	openWindow: function()
	{
		
	},
	
	/* オブジェクトに依存するイベント */
	zentai: {
		/* クリック */
		onclick: function()
		{
			if( getSelectedItemName() == "bin")
			{
				var eventArray = [
					function(){
						showTextNameBox("ぼく","ごくごくごく……");
						discardItem("bin");
					},
					function(){
						showTextNameBox("ぼく","なんだかすごく力がついた気がする！");
					}
				];
				sequenceEvent(eventArray);
				setValue("gokugoku","true");
			}
			else
			{
				showTextNameBox("ぼく","頼れるのは己自身のみ……");
			}
		},
		ondbclick: function()
		{
			
		},
	},

}
