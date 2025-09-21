var scene_right_open =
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
	mega: {
		/* クリック */
		onclick: function()
		{
			var eventArray = [
				function(){
					showTextBox("メガホンを手に入れた");
					getItem("mega");
					openItemWindow("mega");
					changeObjectStatus("scene_right_open","mega","1");
				},
				function(){
					closeItemWindow();
					deleteTextBox();
					/* アイテム取得時にアイテムウィンドウとテキストボックスが同時に閉じない問題…… */
					/* やっぱりアイテム取得を引き金にしたイベントを作るしかないっぽ */
					/* でもバグりそう……このままでいいような気がしてきた */
					/* 現在のアイテム状態Noを記憶するのも必要 */
				}
			];
			sequenceEvent( eventArray );
		},
		ondbclick: function()
		{
			
		},
	},

}
