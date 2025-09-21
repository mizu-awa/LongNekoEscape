/* デフォルト関数（原則、このファイルは変更しない） */

/* -----------------------------シーン--------------------------- */

/* 関数名	：getNowScene()					*/
/* 説明		：現在表示中のシーンを取得する 	*/
/* 引数		：なし 							*/
/* 戻り値	：Element 現在表示中のシーン 	*/
function getNowScene()
{
	/* 変数の宣言 */
	var scenes;				/* シーン一覧 */
	var nowScene;			/* 現在のシーン */
	
	/* シーン一覧を取得 */
	scenes = document.getElementsByClassName("scene");
	
	/* エラー対策 */
	nowScene = scenes[0];

	for( var i = 0 ; i < scenes.length ; i++ )
	{
		/* シーンが表示されていたら */
		if( scenes[i].getAttribute("data-visible") == "yes" ){
			nowScene = scenes[i];
			break;
		}
	}

	return nowScene;
}


/* 関数名	：getNowSceneName()				*/
/* 説明		：現在表示中のシーンを取得する 	*/
/* 引数		：なし 							*/
/* 戻り値	：String 現在表示中のシーン名 	*/
function getNowSceneName()
{
	/* 変数の宣言 */
	var sceneName;		/* シーン名   */
	var nowScene;		/* 現在のシーン */

	/* シーンの取得 */
	nowScene = getNowScene();

	/* シーン名の取得 */
	sceneName = nowScene.getAttribute("name");

	return sceneName;
}


/* 関数名	：getSceneElement( sceneName ) 	*/
/* 説明		：シーン名からシーンを取得する 	*/
/* 引数		：String シーン名	 			*/
/* 戻り値	：Element シーン			 	*/
function getSceneElement( sceneName )
{
	/* 変数の宣言 */
	var scene;	/* シーン */

	/* シーンを取得 */
	scene = document.querySelector("#scenes [name=\"" + sceneName + "\"]" );
	
	return scene;
}


/* 関数名	：moveScene( sceneName ) 	*/
/* 説明		：シーン遷移を行う 			*/
/* 引数		：String 遷移先のシーン名	*/
/* 戻り値	：なし			 			*/
function moveScene( sceneName )
{
	/* 変数の宣言 */
	var nowScene;	/* 現在のシーン       */
	var nextScene;	/* 次に表示するシーン */

	/* 現在のシーンを取得 */
	nowScene = getNowScene();

	/* 現在のシーンを非表示状態にする */
	nowScene.setAttribute("data-visible","no");

	/* 次のシーンの要素を取得 */
	nextScene = getSceneElement( sceneName );

	/* 次のシーンを表示状態にする */
	nextScene.setAttribute("data-visible","yes");
	
	/* 次のシーンの訪問時イベントを実行する */
	runVisitedSceneEvent( sceneName );
}


/* 関数名	：runVisitedSceneEvent( sceneName )	*/
/* 説明		：シーン訪問時の関数を実行する 		*/
/* 引数		：String シーン名					*/
/* 戻り値	：なし			 					*/
function runVisitedSceneEvent( sceneName )
{
	/* 関数の実行 */
	eval( sceneName + "\.visited()");
}


/* 関数名	：pushDirectionButton( button )				*/
/* 説明		：上下左右ボタン押下時のイベントを実行する 	*/
/* 引数		：Element ボタン							*/
/* 戻り値	：なし			 							*/
function pushDirectionButton( button )
{
	/* 変数の宣言 */
	var direction;	/* 方向文字列 */
	var sceneName;	/* シーン名 */
	
	/* 方向とシーン名を取得 */
	direction = button.getAttribute("name");
	sceneName = button.parentNode.getAttribute("name");
	
	/* 関数の実行 */
	eval( sceneName + "\." + direction + "();");
}


/* -------------------------オブジェクト------------------------ */

/* 関数名	：getObject( sceneName, objName )								*/
/* 説明		：シーン名とオブジェクト名からオブジェクトエレメントを取得する 	*/
/* 引数		：String シーン名, String オブジェクト名						*/
/* 戻り値	：Element オブジェクト			 								*/
function getObject( sceneName, objName )
{
	/* 変数の宣言 */
	var obj;
	
	/* オブジェクトのエレメントを取得 */
	obj = document.querySelector("\.scene[name=\"" + sceneName + "\"] [name=\"" + objName + "\"]");
	
	return obj;
}


/* 関数名	：showObject( sceneName, objName )			*/
/* 説明		：オブジェクトを表示状態にする 				*/
/* 引数		：String シーン名, String オブジェクト名	*/
/* 戻り値	：なし			 							*/
function showObject( sceneName, objName )
{
	getObject( sceneName, objName ).setAttribute("data-visible","yes");
}


/* 関数名	：showObject( sceneName, objName )			*/
/* 説明		：オブジェクトを非表示状態にする 			*/
/* 引数		：String シーン名, String オブジェクト名	*/
/* 戻り値	：なし			 							*/
function hideObject( sceneName, objName )
{
	getObject( sceneName, objName ).setAttribute("data-visible","no");
}


/* 関数名	：changeObjectStatus( sceneName, objName, statusNum )			*/
/* 説明		：オブジェクトの状態を変化させる 								*/
/* 引数		：String シーン名, String オブジェクト名, String ステータス番号	*/
/* 戻り値	：なし			 												*/
function changeObjectStatus( sceneName, objName, statusNum )
{
	getObject( sceneName, objName ).setAttribute("data-status",statusNum );
}


/* 関数名	：onclickObject( obj )							*/
/* 説明		：オブジェクトのクリックイベントを実行させる 	*/
/* 引数		：Element オブジェクト							*/
/* 戻り値	：なし			 								*/
function onclickObject( obj )
{
	/* オブジェクト名を取得 */
	var objName = obj.getAttribute("name");
	/* シーン名を取得 */
	var sceneName = obj.parentNode.getAttribute("name");
	
	/* クリックイベントを実行 */
	eval( sceneName + "\." + objName + "\.onclick()" );
}



/* --------------------オブジェクト重なり判定-------------------- */

/* 関数名	：checkPointOverlap( obj , x , y )							*/
/* 説明		：ある座標がオブジェクトと重なっているかどうかを判定する 	*/
/* 引数		：Element オブジェクト, Number x座標, Number y座標			*/
/* 戻り値	：Boolean 重なり判定			 							*/
function checkPointOverlap( obj , x , y )
{
	/* 判定結果 */
	var result;

	/*      オブジェクト.x <= x <= オブジェクト.x + オブジェクト.width */
	/* かつ オブジェクト.y <= y <= オブジェクト.y + オブジェクト.height */
	if(   ( x >= obj.offsetLeft )
		&&( x <= ( obj.offsetLeft + obj.offsetWidth ) )
		&&( y >= obj.offsetTop )
		&&( y <= ( obj.offsetTop + obj.offsetHeight ) )	)
	{
		result = true;
	}
	else
	{
		result = false;
	}

	/* level-up 円形の場合 */

	return result;
}


/* 関数名	：checkOverlap( obj1 , obj2 )						*/
/* 説明		：オブジェクト同士が重なっているかどうかを判定する 	*/
/* 引数		：Element オブジェクト, Element オブジェクト		*/
/* 戻り値	：Boolean 重なり判定			 					*/
function checkOverlap( obj1 , obj2 )
{
	/* 判定結果 */
	var result;
	var result1;
	var result2;
	
	result1 = checkOverlapSub( obj1, obj2 );
	result2 = checkOverlapSub( obj2, obj1 )
	
	if( result1 || result2 )
	{
		result = true;
	}
	else
	{
		result = false;
	}
	
	return result;
}


/* 関数名	：checkOverlapSub( obj1 , obj2 )												*/
/* 説明		：オブジェクト2の四隅の点のいずれかが、オブジェクト1に重なっていたらtrueを返す 	*/
/* 引数		：Element オブジェクト, Element オブジェクト									*/
/* 戻り値	：Boolean 重なり判定			 												*/
function checkOverlapSub( obj1 , obj2 )
{
	/* 判定結果 */
	var result;

	/* 左上・右下・右上・左下の座標接触確認 */
	var resultLeftTop = checkPointOverlap( obj1 , obj2.offsetLeft , obj2.offsetTop );
	var resultRightBottom = checkPointOverlap( obj1 , obj2.offsetLeft + obj2.offsetWidth , obj2.offsetTop + obj2.offsetHeight );
	var resultRightTop = checkPointOverlap( obj1 , obj2.offsetLeft + obj2.offsetWidth , obj2.offsetTop );
	var resultLeftBottom = checkPointOverlap( obj1 , obj2.offsetLeft , obj2.offsetTop + obj2.offsetHeight );

	/*        obj2の左上（ obj2.x , obj2.y )がobj1の中にある */
	/* または obj2の右下（ obj2.x + width , obj2.y + height )がobj1の中にある */
	/* または obj2の右上（ obj2.x + width , obj2.y )がobj1の中にある */
	/* または obj2の左下（ obj2.x , obj2.y + height )がobj1の中にある */
	if( resultLeftTop || resultRightBottom || resultRightTop || resultLeftBottom )
	{
		result = true;
	}
	else
	{
		result = false;
	}

	return result;
}


/* 関数名	：checkInclusion( obj1 , obj2 )								*/
/* 説明		：オブジェクト2がオブジェクト1の中に入っていたらtrueを返す 	*/
/* 引数		：Element 外側オブジェクト, Element 内側オブジェクト		*/
/* 戻り値	：Boolean 重なり判定			 							*/
function checkInclusion( obj1 , obj2 )
{
	/* 判定結果 */
	var result;

	/* 左上・右下の座標接触確認 */
	var resultLeftTop = checkPointOverlap( obj1 , obj2.offsetLeft , obj2.offsetTop );
	var resultRightBottom = checkPointOverlap( obj1 , obj2.offsetLeft + obj2.offsetWidth , obj2.offsetTop + obj2.offsetHeight );

	/*      obj2の左上（ obj2.x , obj2.y )がobj1の中にある */
	/* かつ obj2の右下（ obj2.x + width , obj2.y + height )がobj1の中にある */
	if( resultLeftTop && resultRightBottom )
	{
		result = true;
	}
	else
	{
		result = false;
	}

	return result;
}


/* 関数名	：checkOverlapByObjName( objName1 , objName2 )	*/
/* 説明		：オブジェクト名から重なり判定を行う 			*/
/* 引数		：String オブジェクト名, String オブジェクト名	*/
/* 戻り値	：Boolean 重なり判定			 				*/
function checkOverlapByObjName( objName1 , objName2 )
{
	var obj1;
	var obj2;
	var result;
	
	obj1 = getObject( objName1 );
	obj2 = getObject( objName2 );
	
	result = checkOverlap( obj1, obj2 );
	
	return result;
}


/* 関数名	：checkInclusionByObjName( objName1 , objName2 )			*/
/* 説明		：オブジェクト2がオブジェクト1の中に入っていたらtrueを返す 	*/
/* 引数		：String オブジェクト名, String オブジェクト名				*/
/* 戻り値	：Boolean 重なり判定			 							*/
function checkInclusionByObjName( objName1 , objName2 )
{
	var obj1;
	var obj2;
	var result;
	
	obj1 = getObject( objName1 );
	obj2 = getObject( objName2 );
	
	result = checkInclusion( obj1, obj2 );
	
	return result;
}




/* ---------------------------アイテム-------------------------- */

/* 関数名	：getItemThumbnailObject( itemName )				*/
/* 説明		：アイテム名からアイテムサムネイルエレメントを取得 	*/
/* 引数		：String アイテム名									*/
/* 戻り値	：Element アイテムサムネイル			 			*/
function getItemThumbnailObject( itemName )
{
	/* 変数の宣言 */
	var itemThumbnail;	/* アイテムサムネイル */

	/* アイテムサムネイルを取得 */
	itemThumbnail = document.querySelector("\.item_thumbnail[name=\"" + itemName + "\"]" );
	
	return itemThumbnail;
}


/* 関数名	：getItem( itemName )	*/
/* 説明		：アイテムを取得する 	*/
/* 引数		：String アイテム名		*/
/* 戻り値	：なし			 		*/
function getItem( itemName )
{
	/* 変数の宣言 */
	var itemThumbnail;	/* アイテムサムネイル */
	
	/* アイテム状態を 取得 に変更 */
	itemThumbnail = getItemThumbnailObject( itemName );
	itemThumbnail.setAttribute("data-get","yes");
	
}


/* 関数名	：discardItem( itemName )	*/
/* 説明		：アイテムを破棄する 		*/
/* 引数		：String アイテム名			*/
/* 戻り値	：なし			 			*/
function discardItem( itemName )
{
	/* 変数の宣言 */
	var itemThumbnail;	/* アイテムサムネイル */
	
	/* アイテム状態を 破棄 に変更 */
	itemThumbnail = getItemThumbnailObject( itemName );
	itemThumbnail.setAttribute("data-get","dis");
	
	/* アイテムを非選択状態にする */
	itemThumbnail.setAttribute("data-select","no");
}


/* 関数名	：returnItem( itemName )		*/
/* 説明		：アイテムを未取得状態に戻す 	*/
/* 引数		：String アイテム名				*/
/* 戻り値	：なし			 				*/
function returnItem( itemName )
{
	/* 変数の宣言 */
	var itemThumbnail;	/* アイテムサムネイル */
	
	/* アイテム状態を 未取得 に変更 */
	itemThumbnail = getItemThumbnailObject( itemName );
	itemThumbnail.setAttribute("data-get","no");
	
	/* アイテムを非選択状態にする */
	itemThumbnail.setAttribute("data-select","no");
}


/* 関数名	：disSelectAllItem()					*/
/* 説明		：すべてのアイテムを非選択状態にする 	*/
/* 引数		：なし									*/
/* 戻り値	：なし			 						*/
function disSelectAllItem()
{
	getSelectedItem().setAttribute("data-select","no");
}


/* 関数名	：onclickItemThumbnail( itemThumbnail )		*/
/* 説明		：アイテムサムネイルクリック時のイベント 	*/
/* 引数		：Element アイテムサムネイル				*/
/* 戻り値	：なし			 							*/
function onclickItemThumbnail( itemThumbnail )
{
	/* 変数の宣言 */
	var itemName;	/* アイテム名 */
	var itemSelect;	/* アイテムサムネイルが選択状態かどうか */
	
	/* アイテム名を取得 */
	itemName = itemThumbnail.getAttribute("name");
	
	/* アイテムサムネイルの選択状態を取得 */
	itemSelect = itemThumbnail.getAttribute("data-select");
	
	/* アイテムサムネイルが選択状態の場合 */
	if( itemSelect == "yes" )
	{
		/* アイテムウィンドウを開く */
		openItemWindow( itemName );
	}
	else
	{
		/* アイテムを選択状態にする */
		selectItem( itemName );
	}
}


/* 関数名	：selectItem( itemName )				*/
/* 説明		：アイテムサムネイルを選択状態にする 	*/
/* 引数		：String アイテム名						*/
/* 戻り値	：なし			 						*/
function selectItem( itemName )
{
	/* 変数の宣言 */
	var itemThumbnail;	/* アイテムサムネイル */
	
	/* アイテムのエレメントを取得 */
	itemThumbnail = getItemThumbnailObject( itemName );
	
	/* アイテムが取得済み状態の場合 */
	if( itemThumbnail.getAttribute("data-get") == "yes" )
	{
		/* 選択中のアイテムを非選択状態にする */
		getSelectedItem().setAttribute("data-select","no");
		/* アイテムの状態を選択状態に変更 */
		itemThumbnail.setAttribute("data-select","yes");
	}
}


/* 関数名	：getSelectedItem()				*/
/* 説明		：選択状態のアイテムを取得 		*/
/* 引数		：なし							*/
/* 戻り値	：Element アイテムサムネイル	*/
function getSelectedItem()
{
	/* 変数の宣言 */
	var itemThumbnails;	/* アイテムサムネイル[] */
	var itemThumbnail;	/* アイテムサムネイル 	*/
	
	/* アイテムサムネイルを取得 */
	itemThumbnails = document.getElementsByClassName("item_thumbnail");
	
	/* エラー対策 */
	itemThumbnail = itemThumbnails[0];/* ダミーアイテム */
	
	for( var i = 0 ; i < itemThumbnails.length ; i++ )
	{
		if( itemThumbnails[i].getAttribute("data-select") == "yes" ){
			itemThumbnail = itemThumbnails[i];
			break;
		}
	}
	
	return itemThumbnail;
}


/* 関数名	：getSelectedItemName()		*/
/* 説明		：選択状態のアイテムを取得 	*/
/* 引数		：なし						*/
/* 戻り値	：String アイテム名			*/
function getSelectedItemName()
{
	/* 変数の宣言 */
	var itemThumbnail;	/* アイテムサムネイル */
	
	/* 選択状態のアイテムサムネイルを取得 */
	itemThumbnail = getSelectedItem();
	
	return itemThumbnail.getAttribute("name");
}


/* 関数名	：openItemWindow( itemName )	*/
/* 説明		：アイテムウィンドウを開く 		*/
/* 引数		：String アイテム名				*/
/* 戻り値	：なし							*/
function openItemWindow( itemName )
{
	/* 変数の宣言 */
	var item;			/* アイテムウィンドウ */
	var itemThumbnail;	/* アイテムサムネイル */
	
	item = document.querySelector("\.item[name=\"" + itemName + "\"]" );
	itemThumbnail = document.querySelector("\.item_thumbnail[name=\"" + itemName + "\"]" );
	
	/* アイテムが取得済み状態の場合 */
	if( itemThumbnail.getAttribute("data-get") == "yes" )
	{
		/* 現在表示中のアイテムを非表示にする */
		getSelectedItemView().setAttribute("data-visible","no");
		
		/* アイテムをdisplay=blockにする */
		item.setAttribute("data-visible","yes");
		
		/* アイテムウィンドウを display=blockにする */
		document.getElementById("item_view_back").style.display = "block";
		document.getElementById("item_view").style.display = "block";
	}
}


/* 関数名	：closeItemWindow()				*/
/* 説明		：アイテムウィンドウを閉じる 	*/
/* 引数		：なし							*/
/* 戻り値	：なし							*/
function closeItemWindow()
{
	/* アイテムウィンドウを display=noneに */
	document.getElementById("item_view_back").style.display = "none";
	document.getElementById("item_view").style.display = "none";
	
}


/* 関数名	：getSelectedItemView()						*/
/* 説明		：現在ウィンドウを開いているアイテムを取得 	*/
/* 引数		：なし										*/
/* 戻り値	：Element アイテム							*/
function getSelectedItemView()
{
	/* 変数の宣言 */
	var items;	/* アイテム[] */
	var item;	/* アイテム   */
	
	/* アイテムウィンドウをすべて取得 */
	items = document.getElementsByClassName("item");
	
	/* エラー対策 */
	item = items[0];	/* ダミーアイテム */
	
	for( var i = 0 ; i < items.length ; i++ )
	{
		if( items[i].getAttribute("data-visible") == "yes" ){
			item = items[i];
			break;
		}
	}
	
	return item;
}


/* -------------------------アイテムオブジェクト------------------------ */

/* 関数名	：getItemObject( itemName, objName )		*/
/* 説明		：アイテムオブジェクトを取得 				*/
/* 引数		：String アイテム名, String オブジェクト名	*/
/* 戻り値	：Element アイテムオブジェクト				*/
function getItemObject( itemName, objName )
{
	/* 変数の宣言 */
	var obj;
	
	/* アイテムオブジェクトを取得 */
	obj = document.querySelector("\.item[name=\"" + itemName + "\"] [name=\"" + objName + "\"]");
	
	return obj;
}


/* 関数名	：showItemObject( itemName, objName )		*/
/* 説明		：アイテムオブジェクトを表示状態にする 		*/
/* 引数		：String アイテム名, String オブジェクト名	*/
/* 戻り値	：なし										*/
function showItemObject( itemName, objName )
{
	/* アイテムオブジェクトを表示状態にする */
	getItemObject( itemName, objName ).setAttribute("data-visible","yes");
}

/* 関数名	：hideItemObject( itemName, objName )		*/
/* 説明		：アイテムオブジェクトを非表示状態にする 	*/
/* 引数		：String アイテム名, String オブジェクト名	*/
/* 戻り値	：なし										*/
function hideItemObject( itemName, objName )
{
	/* アイテムオブジェクトを非表示状態にする */
	getItemObject( itemName, objName ).setAttribute("data-visible","no");
}


/* 関数名	：changeStatusItemObject( itemName, objName, statusNum )	*/
/* 説明		：アイテムオブジェクトの状態を変化させる 					*/
/* 引数		：String アイテム名, String オブジェクト名, String 状態番号	*/
/* 戻り値	：なし														*/
function changeStatusItemObject( itemName, objName, statusNum )
{
	getItemObject( itemName, objName ).setAttribute("data-status",statusNum );
}

/* アイテムオブジェクト用onclick関数実行(オブジェクト) */
/* 普通のオブジェクトと一緒なので暫定なし… */

/* ---------------------------BGM・SE--------------------------- */

/* BGMの宣言 */
var nowBGM = new Audio();/* BGM音量はロード時に読み込む */
/* SE音量の宣言（初期値） */
var seVolume = 0.5;


/* 関数名	：playBGM( fileName , loop )				*/
/* 説明		：BGMを再生する 							*/
/* 引数		：String ファイル名, Boolean ループの有無	*/
/* 戻り値	：なし										*/
function playBGM( fileName , loop )
{
	nowBGM.src = fileName;
	nowBGM.loop = loop; /* Androidで非対応？ */
	nowBGM.play();
}


/* 関数名	：stopBGM()		*/
/* 説明		：BGMを停止する */
/* 引数		：なし			*/
/* 戻り値	：なし			*/
function stopBGM()
{
	nowBGM.pause();
}


/* 関数名	：playSE( fileName )	*/
/* 説明		：SEを再生する 			*/
/* 引数		：String ファイルパス	*/
/* 戻り値	：なし					*/
function playSE( fileName )
{
	var se = new Audio();
	se = fileName;
	se.volume = seVolume;
	se.loop = false;
	se.play();
}


/* 関数名	：upVolumeBGM()		*/
/* 説明		：BGMの音量を上げる */
/* 引数		：なし				*/
/* 戻り値	：なし				*/
function upVolumeBGM()
{
	nowBGM.volume += 0.1;
}


/* 関数名	：downVolumeBGM()	*/
/* 説明		：BGMの音量を下げる */
/* 引数		：なし				*/
/* 戻り値	：なし				*/
function downVolumeBGM()
{
	nowBGM.volume -= 0.1;
}


/* 関数名	：changeVolumeBGM( volume )	*/
/* 説明		：BGMの音量を変える 		*/
/* 引数		：Number 音量（0～1.0）		*/
/* 戻り値	：なし						*/
function changeVolumeBGM( volume )
{
	nowBGM.volume = volume;
}


/* 関数名	：upVolumeSE()		*/
/* 説明		：SEの音量を上げる */
/* 引数		：なし				*/
/* 戻り値	：なし				*/
function upVolumeSE()
{
	seVolume += 0.1;
}


/* 関数名	：downVolumeSE()	*/
/* 説明		：SEの音量を下げる */
/* 引数		：なし				*/
/* 戻り値	：なし				*/
function downVolumeSE()
{
	seVolume -= 0.1;
}


/* 関数名	：changeVolumeSE( volume )	*/
/* 説明		：SEの音量を変える 			*/
/* 引数		：Number 音量（0～1.0）		*/
/* 戻り値	：なし						*/
function changeVolumeSE( volume )
{
	seVolume = volume;
}

/* -----------------------------変数---------------------------- */

/* 関数名	：setValue( variable , value )	*/
/* 説明		：変数に値をセット 				*/
/* 引数		：String 変数名, 型指定なし 値	*/
/* 戻り値	：なし							*/
function setValue( variable , value )
{
	/* 変数の宣言 */
	var valueText;	/* 値 */
	var valueType;	/* 値の型 */
	
	valueType = typeof(value);
	
	/* 型に合わせて代入の状態を変える */
	valueText = value;
	if( valueType == "string" )
	{
		valueText = "\"" + value + "\"";
	}
	
	eval("gameVariable." + variable + "=" + valueText );
}


/* 関数名	：getValue( variable )	*/
/* 説明		：変数の値を参照 		*/
/* 引数		：String 変数名			*/
/* 戻り値	：型指定なし 値			*/
function getValue( variable )
{
	return eval("gameVariable." + variable );
}


/* --------------------------タイマ・時間----------------------- */

/* 関数名	：startTimer( timer )	*/
/* 説明		：タイマの開始/再開 	*/
/* 引数		：String タイマ名		*/
/* 戻り値	：なし					*/
function startTimer( timer )
{
}


/* 関数名	：stopTimer( timer )	*/
/* 説明		：タイマの一時停止	 	*/
/* 引数		：String タイマ名		*/
/* 戻り値	：なし					*/
function stopTimer( timer )
{
}


/* 関数名	：getCountTimer( timer )	*/
/* 説明		：タイマのカウントを取得	*/
/* 引数		：String タイマ名			*/
/* 戻り値	：Number カウント			*/
function getCountTimer( timer )
{
}


/* ----------------------------システム------------------------- */

/* 関数名	：save( num )			*/
/* 説明		：セーブ				*/
/* 引数		：Number スロット番号	*/
/* 戻り値	：なし					*/
function save( num )
{
}


/* 関数名	：load( num )			*/
/* 説明		：ロード				*/
/* 引数		：Number スロット番号	*/
/* 戻り値	：なし					*/
function load( num )
{
}


/* ------------------------テキストボックス--------------------- */

/* 関数名	：showTextBox( text )	*/
/* 説明		：テキストを表示		*/
/* 引数		：String テキスト		*/
/* 戻り値	：なし					*/
function showTextBox( text )
{
	/* 変数の宣言 */
	var html;	/* innerHTMLの中身 */
	
	/* 一度すべてのテキストボックスを消去 */
	deleteTextBox();
	
	/* 暫定 次のクリックでテキストボックスが消える */
	document.getElementById("click_box").onclick = function(){ deleteTextBox(); };

	/* pタグで囲む */
	html = "<p>" + text + "</p>";
	
	document.getElementById("text_box_text").innerHTML = html;
	document.getElementById("text_box").style.display = "block";
	document.getElementById("click_box").style.display = "block";
}


/* 関数名	：showTextNameBox( name , text )	*/
/* 説明		：テキストと人物名を表示			*/
/* 引数		：String 名前, String テキスト		*/
/* 戻り値	：なし								*/
function showTextNameBox( name , text )
{
	document.getElementById("name_text").innerHTML = name;
	document.getElementById("name_text").style.display = "block";
	showTextBox( text );
}


/* 関数名	：showTextNameImgBox( name , imgUrl , text )		*/
/* 説明		：テキストと人物画像と人物名を表示					*/
/* 引数		：String 名前, String 人物画像URL, String テキスト	*/
/* 戻り値	：なし												*/
function showTextNameImgBox( name , imgUrl , text )
{
	document.getElementById("text_box_image").style.backgrounImage = "url(\"" + imgUrl + "\")";
	document.getElementById("text_box_image").style.display = "block";
	showTextNameBox( name , text );
}


/* 関数名	：deleteTextBox()					*/
/* 説明		：テキストと人物画像と人物名を削除	*/
/* 引数		：なし								*/
/* 戻り値	：なし								*/
function deleteTextBox()
{
	document.getElementById("text_box").style.display = "none";
	document.getElementById("text_box_image").style.display = "none";
	document.getElementById("name_text").style.display = "none";
	document.getElementById("click_box").style.display = "none";
}


/* ----------------------------立ち絵--------------------------- */

/* 関数名	：getCharacterImage( crl )				*/
/* 説明		：立ち絵のエレメントを取得				*/
/* 引数		：String 立ち絵位置（左=l 中央=c 右=r）	*/
/* 戻り値	：Element 立ち絵						*/
function getCharacterImage( crl )
{
	/*変数の宣言*/
	var cImaobjge;
	var crlText;
	
	switch(crl){
		case "c":
			crlText = "center";
			break;
		case "r":
			crlText = "right";
			break;
		case "l":
			crlText = "left";
			break;
		default:
			return;
	}
	
	/* 立ち絵エレメントを取得 */
	obj = document.querySelector("#character_image [name=\"" + crlText + "\"]" );
	
	return obj;
}


/* 関数名	：showCharacterImage( crl , imgUrl )					*/
/* 説明		：立ち絵を表示											*/
/* 引数		：String 立ち絵位置（左=l 中央=c 右=r）, String 画像URL	*/
/* 戻り値	：なし													*/
function showCharacterImage( crl , imgUrl )
{
	/* 背景画像を変更 */
	getCharacterImage( crl ).style.backgroundImage = "url(\"" + imgUrl + "\")";
	
	/* 立ち絵と立ち絵全体のdisplayをblockに変更 */
	getCharacterImage( crl ).style.display = "block";
	document.getElementById("character_image").style.display = "block";
}


/* 関数名	：deleteCharacterImage( crl )			*/
/* 説明		：位置を指定して立ち絵を消去			*/
/* 引数		：String 立ち絵位置（左=l 中央=c 右=r）	*/
/* 戻り値	：なし									*/
function deleteCharacterImage( crl )
{
	/* 暫定 */
	getCharacterImage( crl ).style.display = "none";
	
	/* 中身がなければ全消去 */
}


/* 関数名	：deleteAllcharacterImage()	*/
/* 説明		：立ち絵を全消去			*/
/* 引数		：なし						*/
/* 戻り値	：なし						*/
function deleteAllcharacterImage()
{
	deleteCharacterImage("c");
	deleteCharacterImage("r");
	deleteCharacterImage("l");
	document.getElementById("character_image").style.display = "none";
}

/* level-up 左右反転設定 */


/* -------------------------シーケンスイベント-------------------------- */
/* 関数名	：sequenceEvent( array )					*/
/* 説明		：クリックで順番に発生するイベントを起こす	*/
/* 引数		：Array イベント配列						*/
/* 戻り値	：なし										*/
function sequenceEvent( array )
{
	/* 先頭のイベントを実行 */
	array.shift()();
	
	/* まだ実行していないイベントがあったら */
	if( array.length > 0 )
	{
		/* クリックボックスを表示する */
		document.getElementById("click_box").style.display = "block";
		/* クリックボックスのクリックイベントを次のイベントに設定 */
		document.getElementById("click_box").onclick = function(){ sequenceEvent( array );};
	}
	/* 最後のイベントの場合 */
	else
	{
		/* クリックボックスに「クリックボックスとテキストボックスを消去する」イベントを設定 */
		document.getElementById("click_box").onclick = function(){
			document.getElementById("click_box").style.display = "none";
			deleteTextBox();//暫定
			deleteAllcharacterImage();//暫定
		};
	}
}

/* ----------------------------マウス--------------------------- */

/* 関数名	：getMousePointX()					*/
/* 説明		：マウスのX座標を取得				*/
/* 引数		：なし								*/
/* 戻り値	：Number マウスのX座標				*/
function getMousePointX()
{
	
}


/* 関数名	：getMousePointY()					*/
/* 説明		：マウスのY座標を取得				*/
/* 引数		：なし								*/
/* 戻り値	：Number マウスのY座標				*/
function getMousePointY()
{
}


/* 関数名	：checkOverlapMouse()				*/
/* 説明		：マウスとオブジェクトの重なり判定	*/
/* 引数		：なし								*/
/* 戻り値	：Boolean 重なり判定				*/
function checkOverlapMouse()
{
}


/*level-up アニメーション*/
