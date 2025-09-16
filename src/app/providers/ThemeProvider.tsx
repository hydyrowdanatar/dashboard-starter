import { ConfigProvider, theme as AntdTheme } from 'antd';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
                                                                         children,
                                                                       }) => {

  // Define light and dark theme configurations
  // const lightTheme = {
  //   token: {
  //     colorPrimary: '#f7941d', // Primary color (--yellow900)
  //     colorBgBase: '#ffffff', // Background color (--gray50)
  //     colorText: '#012666', // Text color (--blue900)
  //     colorLink: '#012666', // Link color (--yellow900)
  //     colorInfo: '#012666', // Info color (--blue900)
  //     colorSuccess: '#12805c', // Success color (--green600)
  //     colorWarning: '#f7941d', // Warning color (--yellow900)
  //     colorError: '#c9252d', // Error color (--red600)
  //   },
  //   components: {
  //     Layout: {
  //       headerBg: '#ffffff', // --gray50
  //       bodyBg: '#f8fbff', // --gray40
  //     },
  //     Menu: {
  //       itemHoverBg: '#ffe2c3', // --yellow100
  //       itemHoverColor: '#f7941d', // --yellow900
  //       itemSelectedBg: '#ffe2c3', // --yellow100
  //       itemSelectedColor: '#f7941d', // --yellow900
  //       itemFontWeight: 800,
  //     },
  //     Button: {
  //       colorPrimary: '#f7941d', // Primary button color (--yellow900)
  //       colorPrimaryHover: '#f9992d', // Hover color (--yellow800)
  //       colorPrimaryActive: '#fb9e3a', // Active color (--yellow700)
  //       colorPrimaryText: '#ffffff', // Text color on primary button
  //       defaultBg: '#f8fbff', // Default button background (--gray40)
  //       defaultColor: '#012666', // Default text color (--blue900)
  //       defaultBorderColor: '#e1e1e1', // Default border color (--gray300)
  //       defaultHoverBg: '#ffe2c3', // Default hover background (--yellow100)
  //       defaultHoverColor: '#f7941d', // Default hover text color (--yellow900)
  //       defaultActiveBg: '#ffe2c3', // Default active background (--yellow100)
  //       defaultActiveColor: '#f7941d', // Default active text color (--yellow900)
  //     },
  //   },
  // };

  const darkTheme = {
    algorithm: AntdTheme.darkAlgorithm,
    token: {
      colorPrimary: '#4e9eff', // Vibrant blue accent
      colorBgBase: '#141414',  // Main background
      colorText: '#e6e6e6',    // Light gray text (not pure white, softer on eyes)
      colorInfo: '#4e9eff',
      colorSuccess: '#52c41a', // AntD green
      colorWarning: '#faad14', // AntD amber
      colorError: '#ff4d4f',   // AntD red
      boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.6)',
      colorBgSolid: '#1f1f1f', // Card-like surfaces
    },
    components: {
      Layout: {
        headerBg: '#1c1c1c', // Darker header
        bodyBg: '#141414',   // Matches base
      },
      Menu: {
        itemHoverBg: '#2a2a2a',
        itemHoverColor: '#4e9eff',
        itemSelectedBg: '#4e9eff',
        itemSelectedColor: '#ffffff',
        itemFontWeight: 600,
        bodyBg: '#141414',
      },
      Button: {
        colorPrimary: '#4e9eff',
        colorPrimaryHover: '#69b0ff',
        colorPrimaryActive: '#3a8be0',
        colorPrimaryText: '#ffffff',
        defaultBg: '#1f1f1f',
        defaultColor: '#e6e6e6',
        defaultBorderColor: '#303030',
        defaultHoverBg: '#2a2a2a',
        defaultHoverColor: '#4e9eff',
        defaultActiveBg: '#3a8be0',
        defaultActiveColor: '#ffffff',
      },
      Typography: {
        fontSize: 16,
      },
      Space: {
        bodyBg: '#141414',
      },


    },
  };

  return (
    <ConfigProvider theme={darkTheme}>
      {children}
    </ConfigProvider>
  );
};
