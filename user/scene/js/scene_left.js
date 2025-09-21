var scene_left =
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
		moveScene("scene_back_right");
		
	},
	
	/* 右ボタン押下時イベント */
	right: function()
	{
		moveScene("scene_front_left");
		
	},
	
	
	/* オブジェクトに依存するイベント */
	tonari: {
		/* クリック */
		onclick: function()
		{
			if( getSelectedItemName() == "mega" ){
				var eventArray = [
					function(){
						showTextNameBox("ぼく","そうだ<br>大きな声で隣の人を呼べば<br>気づいてもらえるかもしれない！");
					},
					function(){
						showTextNameBox("ぼく","メガホンを使って……");
					},
					function(){
						/* level-up 文字サイズ大きくする関数？ */
						showTextNameBox("ぼく","<span style='font-size: 1.5em;'>おーーーい！！隣の人！！！！！！！！</span>");
						discardItem("mega");
					},
					function(){
						showCharacterImage("c","user/media/image/character/girl/komari.png");
						showTextNameBox("隣人","どうしました？大丈夫ですか？");
					},
					function(){
						showTextNameBox("ぼく","本当に来た！");
					},
					function(){
						showTextNameBox("ぼく","フェンスの向こうにいるはずなのに、<br>なぜかこっち側にいるように見える……");
					},
					function(){
						showCharacterImage("c","user/media/image/character/girl/normal.png");
						showTextNameBox("隣人","あの、なんですか？<br>呼びましたよね？");
					},
					function(){
						showTextNameBox("ぼく","あのっそのっ<br>庭から家に入れなくなって……");
					},
					function(){
						showTextNameBox("隣人","鍵がかかっているんですか？");
					},
					function(){
						showTextNameBox("ぼく","そういうわけではなくて、何か、つかえてて……<br>家に人いなくて");
					},
					function(){
						showCharacterImage("c","user/media/image/character/girl/komari.png");
						showTextNameBox("隣人","それは大変ですね<br>でも、助ける方法が思いつきません<br>私にできることはありますか？<br>");
					},
					function(){
						showTextNameBox("ぼく","隣の人に来てもらったものの、<br>何を頼むか考えてなかったや……");
						setValue("tonari",true);
					},
				];
				sequenceEvent( eventArray );
			}
			else if( getValue("tonari") == false )
			{
				showTextNameBox("ぼく","フェンスの向こうは隣の家の庭だ<br>お隣さんは緑が多いなぁ");
			}
		},
		ondbclick: function()
		{
			
		},
	},
	mi: {
		/* クリック */
		onclick: function()
		{
			if( getValue("tonari") == false )
			{
				showTextNameBox("ぼく","なんかの実だ");
			}
			else if( ( getValue("mimorai") == 1 ) && ( getValue("miage") != false ) )
			{
				sequenceEvent(eventArrayMi2);
			}
			else if( getValue("mimorai") == 0 )
			{
				sequenceEvent(eventArrayMi);
			}
		},
		ondbclick: function()
		{
			
		},
	},
	mi2: {
		/* クリック */
		onclick: function()
		{
			if( getValue("tonari") == false )
			{
				showTextNameBox("ぼく","なんかの実だ");
			}
			else if( ( getValue("mimorai") == 1 ) && ( getValue("miage") != false ) )
			{
				sequenceEvent(eventArrayMi2);
			}
			else if( getValue("mimorai") <= 0 )
			{
				sequenceEvent(eventArrayMi);
			}
		},
		ondbclick: function()
		{
			
		},
	},

}

var eventArrayMi = [
	function(){
		showTextNameBox("ぼく","あのぅ、すみません");
	},
	function(){
		showCharacterImage("c","user/media/image/character/girl/normal.png");
		showTextNameBox("隣人","なんですか？");
	},
	function(){
		showTextNameBox("ぼく","この実ってなんの実なんですか？");
	},
	function(){
		showCharacterImage("c","user/media/image/character/girl/komari.png");
		showTextNameBox("隣人","親が育てているので、<br>よく知らないのですが……");
	},
	function(){
		showTextNameBox("ぼく","あ、そ、そうなんですね");
	},
	function(){
		showCharacterImage("c","user/media/image/character/girl/smile.png");
		showTextNameBox("隣人","でも、美味しいみたいですよ");
	},
	function(){
		showTextNameBox("ぼく","そうなんですか？");
	},
	function(){
		showCharacterImage("c","user/media/image/character/girl/normal.png");
		showTextNameBox("隣人","なんかよく動物に食べられるんです<br>ねこのような、虫のようなやつに……");
	},
	function(){
		showTextNameBox("ぼく","そうなんですか！？");
	},
	function(){
		showTextNameBox("ぼく","あの、その実ってもらえたりしませんか！？");
	},
	function(){
		showCharacterImage("c","user/media/image/character/girl/smile.png");
		showTextNameBox("隣人","いいですよ、どうぞ");
	},
	function(){
		showTextNameBox("ぼく","やったあ！");
	},
	function(){
		getItem("mi");
		showTextBox("果物を手に入れた");
		openItemWindow("mi");
		setValue("mimorai" ,getValue("mimorai") + 1 );
	},
	function(){
		closeItemWindow();
		deleteTextBox();
		deleteAllcharacterImage();
	}
];

var eventArrayMi2 = [
	function(){
		showTextNameBox("ぼく","あのぅ、すみません");
	},
	function(){
		showCharacterImage("c","user/media/image/character/girl/normal.png");
		showTextNameBox("隣人","なんですか？");
	},
	function(){
		showTextNameBox("ぼく","もういっこ、実を貰ってもいいですか？");
	},
	function(){
		showCharacterImage("c","user/media/image/character/girl/smile.png");
		showTextNameBox("隣人","いいですよ、どうぞ");
	},
	function(){
		showTextNameBox("ぼく","やったあ！");
	},
	function(){
		getItem("mi");
		showTextBox("果物を手に入れた");
		openItemWindow("mi");
		setValue("mimorai" ,getValue("mimorai") + 1 );
	},
	function(){
		closeItemWindow();
		deleteTextBox();
		deleteAllcharacterImage();
	}
];
