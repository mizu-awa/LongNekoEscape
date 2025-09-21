var scene_right =
{
	/* シーン訪問時のイベント */
	visited: function()
	{
		
	},
	
	/* 上ボタン押下時イベント */
	up: function()
	{
		
	},
	
	/* 下ボタン押下時イベント */
	down: function()
	{
		
	},
	
	/* 左ボタン押下時イベント */
	left: function()
	{
		moveScene("scene_front_right");
		
	},
	
	/* 右ボタン押下時イベント */
	right: function()
	{
		moveScene("scene_back_left");
		
	},
	
	
	/* オブジェクトに依存するイベント */
	monooki: {
		/* クリック */
		onclick: function()
		{
			if( getSelectedItemName() == "key" )
			{
				showTextNameBox("ぼく","鍵が開いたぞ！");
				discardItem("key");
				setValue("open",true);
				moveScene("scene_right_open");
			}
			else
			{
				showTextNameBox("ぼく","開かない<br>鍵がかかっているようだ");
				setValue("souko",true);
			}
			
		},
		ondbclick: function()
		{
			
		},
	},

}
