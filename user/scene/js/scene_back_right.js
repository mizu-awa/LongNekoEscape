var scene_back_right =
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
		moveScene("scene_back_left");
		
	},
	
	/* 右ボタン押下時イベント */
	right: function()
	{
		moveScene("scene_left");
		
	},
	
	
	/* オブジェクトに依存するイベント */
	zentai: {
		/* クリック */
		onclick: function()
		{
			showTextNameBox("ぼく","このフェンスの向こうは外だが、超えられそうにない");
			
		},
		ondbclick: function()
		{
			
		},
	},
	sora: {
		/* クリック */
		onclick: function()
		{
			if( getSelectedItemName() == "mi" ){
				var eventArray = [
					function()
					{
						showTextNameBox("ぼく","えーーい！");
						showObject("scene_back_right","mi");
						discardItem("mi");
					},
					function()
					{
						showTextNameBox("ぼく","あっ食いついた！！");
						showObject("scene_back_right","neko");
					},
					function()
					{
						showTextNameBox("ぼく","ねこ（？）は果物と共に消えていった……");
						hideObject("scene_front_left","neko");
						hideObject("scene_front_left","oki");
						hideObject("scene_front_left","mono");
						hideObject("scene_front_left","kagi");
						
						hideObject("scene_back_right","mi");
						hideObject("scene_back_right","neko");
						
						setValue("escape",true);
					}
				];
				sequenceEvent(eventArray);
			}
		},
		ondbclick: function()
		{
			
		},
	},
	neko: {
		/* クリック */
		onclick: function()
		{
			
		},
		ondbclick: function()
		{
			
		},
	},
	mi: {
		/* クリック */
		onclick: function()
		{
			
		},
		ondbclick: function()
		{
			
		},
	},

}
