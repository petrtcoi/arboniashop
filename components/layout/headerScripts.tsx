import Head from 'next/head'
import Script from 'next/script'
import React, { useEffect } from 'react'
import { YMInitializer } from 'react-yandex-metrika'

import { initLinkGoalTracking } from '../../utils/metrika'

type HeaderScriptsProps = {}

const HeaderScripts: React.FC<HeaderScriptsProps> = () => {
	// Один обработчик на весь сайт: клики по tel:, WhatsApp, Telegram и mailto: уходят целями в Метрику
	useEffect(() => initLinkGoalTracking(), [])

	return (
		<>
			<Head>
				<meta
					name='viewport'
					content='initial-scale=1.0, width=device-width'
				/>
			</Head>
			<YMInitializer
				accounts={[89126477]}
				options={{
					defer: true,
					webvisor: true,
					ecommerce: 'dataLayer',
					trackLinks: true,
					accurateTrackBounce: true,
					clickmap: true,
				}}
			/>

			<Script
				id='top-mail-ru-counter'
				strategy='afterInteractive'
				dangerouslySetInnerHTML={{
					__html: `
            setTimeout(function() {
              var _tmr = window._tmr || (window._tmr = []);
              _tmr.push({id: "3549747", type: "pageView", start: (new Date()).getTime()});
              (function (d, w, id) {
                if (d.getElementById(id)) return;
                var ts = d.createElement("script"); ts.type = "text/javascript"; ts.async = true; ts.id = id;
                ts.src = "https://top-fwz1.mail.ru/js/code.js";
                var f = function () {var s = d.getElementsByTagName("script")[0]; s.parentNode.insertBefore(ts, s);};
                if (w.opera == "[object Opera]") { d.addEventListener("DOMContentLoaded", f, false); } else { f(); }
              })(document, window, "tmr-code");
            }, 3000);
          `,
				}}
			/>
			<noscript>
				<div>
					<img
						src='https://top-fwz1.mail.ru/counter?id=3549747;js=na'
						style={{ position: 'absolute', left: '-9999px' }}
						alt='Top.Mail.Ru'
					/>
				</div>
			</noscript>

			<Script
				id='amo-social-button'
				strategy='afterInteractive'
				dangerouslySetInnerHTML={{
					__html: `
            (function(a,m,o){if(a[m]||document.getElementById(m+'_script'))return;a[m]={id:"414362",hash:"509187c68d29450273b17f2ae6d4210ac5056e7f2da3ada5c8110e45083e4c12",locale:"ru",inline:false,setMeta:function(p){this.params=(this.params||[]).concat([p])}};a[o]=a[o]||function(){(a[o].q=a[o].q||[]).push(arguments)};var d=a.document,s=d.createElement('script');s.async=true;s.id=m+'_script';s.src='https://gso.amocrm.ru/js/button.js';d.head&&d.head.appendChild(s)})(window,'amo_social_button','amoSocialButton');
          `,
				}}
			/>
		</>
	)
}

export default HeaderScripts
