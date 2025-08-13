export const capabilities = `<Capabilities xmlns="http://www.opengis.net/wmts/1.0" xmlns:ows="http://www.opengis.net/ows/1.1" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:gml="http://www.opengis.net/gml" xsi:schemaLocation="http://www.opengis.net/wmts/1.0 http://schemas.opengis.net/wmts/1.0/wmtsGetCapabilities_response.xsd" version="1.0.0">
<!-- Service Identification -->
<ows:ServiceIdentification>
    <ows:Title>WMTS Orthofoto 1983-1999</ows:Title>
    <ows:Abstract>Der WMTS Dienst fuer das Orthofoto 1983-1999 ist eine Rasterkarte in Form eines vorgenerierten Kachel-Caches in der Projektion: EPSG:31258</ows:Abstract>
    <ows:ServiceType>OGC WMTS</ows:ServiceType>
    <ows:ServiceTypeVersion>1.0.0</ows:ServiceTypeVersion>
</ows:ServiceIdentification>
<!-- Provider-->
<ows:ServiceProvider>
    <ows:ProviderName>KAGIS - Land Kaernten</ows:ProviderName>
    <ows:ProviderSite xlink:href="https://kagis.ktn.gv.at"/>
    <ows:ServiceContact>
        <ows:ContactInfo>
            <ows:Address>
                <ows:City>Klagenfurt</ows:City>
                <ows:Country>Austria</ows:Country>
                <ows:ElectronicMailAddress>kagis@ktn.gv.at</ows:ElectronicMailAddress>
            </ows:Address>
        </ows:ContactInfo>
    </ows:ServiceContact>
</ows:ServiceProvider>
<!-- Operations Metadata -->
<ows:OperationsMetadata>
    <ows:Operation name="GetCapabilities">
        <ows:DCP>
            <ows:HTTP>
                <ows:Get xlink:href="https://gis.ktn.gv.at/OGD/rtc">
                    <ows:Constraint name="GetEncoding">
                        <ows:AllowedValues>
                            <ows:Value>RESTful</ows:Value>
                        </ows:AllowedValues>
                    </ows:Constraint>
                </ows:Get>
            </ows:HTTP>
        </ows:DCP>
    </ows:Operation>
    <!-- GetTile -->
    <ows:Operation name="GetTile">
        <ows:DCP>
            <ows:HTTP>
                <ows:Get xlink:href="https://gis.ktn.gv.at/OGD/rtc">
                    <ows:Constraint name="GetEncoding">
                        <ows:AllowedValues>
                            <ows:Value>RESTful</ows:Value>
                        </ows:AllowedValues>
                    </ows:Constraint>
                </ows:Get>
            </ows:HTTP>
        </ows:DCP>
    </ows:Operation>
</ows:OperationsMetadata>
<Contents>
    <!-- Layer -->
    <Layer>
        <ows:Title>Ortho 1983-1999</ows:Title>
        <ows:Identifier>tilecache_ortho_83_99</ows:Identifier>
        <ows:BoundingBox crs="urn:ogc:def:crs:EPSG::31258">
            <ows:LowerCorner>111871.360936951 382761.8933615012</ows:LowerCorner>
            <ows:UpperCorner>253506.25403528888 604987.341343819</ows:UpperCorner>
        </ows:BoundingBox>
        <ows:WGS84BoundingBox crs="urn:ogc:def:crs:OGC:2:84">
            <ows:LowerCorner>12.442197980476916 46.12908803990147</ows:LowerCorner>
            <ows:UpperCorner>15.386895699410875 47.42090756083137</ows:UpperCorner>
        </ows:WGS84BoundingBox>
        <Style isDefault="true">
            <ows:Identifier>default</ows:Identifier>
        </Style>
        <Format>image/jpg</Format>
        <TileMatrixSetLink>
            <TileMatrixSet>ortho_1983_1999_epsg31258</TileMatrixSet>
        </TileMatrixSetLink>
        <ResourceURL format="image/jpg" resourceType="tile" template="https://gis.ktn.gv.at/OGD/rtc/{Style}/{TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol}.jpg"/>
    </Layer>
    <!-- TileMatrixSet -->
    <TileMatrixSet>
        <ows:Identifier>ortho_1983_1999_epsg31258</ows:Identifier>
        <ows:BoundingBox crs="urn:ogc:def:crs:EPSG::31258">
            <ows:LowerCorner>111871.360936951 382761.8933615012</ows:LowerCorner>
            <ows:UpperCorner>253506.25403528888 604987.341343819</ows:UpperCorner>
        </ows:BoundingBox>
        <ows:SupportedCRS>urn:ogc:def:crs:EPSG::31258</ows:SupportedCRS>
        <TileMatrix>
            <ows:Identifier>00</ows:Identifier>
            <ScaleDenominator>944942.3660750897</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>43</MatrixWidth>
            <MatrixHeight>37</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>01</ows:Identifier>
            <ScaleDenominator>472471.18303754483</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>86</MatrixWidth>
            <MatrixHeight>73</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>02</ows:Identifier>
            <ScaleDenominator>236235.59151877242</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>171</MatrixWidth>
            <MatrixHeight>145</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>03</ows:Identifier>
            <ScaleDenominator>94494.23660750895</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>427</MatrixWidth>
            <MatrixHeight>361</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>04</ows:Identifier>
            <ScaleDenominator>47247.118303754476</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>853</MatrixWidth>
            <MatrixHeight>722</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>05</ows:Identifier>
            <ScaleDenominator>23623.559151877238</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>1706</MatrixWidth>
            <MatrixHeight>1444</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>06</ows:Identifier>
            <ScaleDenominator>18898.84732150179</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>2133</MatrixWidth>
            <MatrixHeight>1805</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>07</ows:Identifier>
            <ScaleDenominator>14174.135491126344</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>2844</MatrixWidth>
            <MatrixHeight>2407</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>08</ows:Identifier>
            <ScaleDenominator>9449.423660750896</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>4265</MatrixWidth>
            <MatrixHeight>3610</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>09</ows:Identifier>
            <ScaleDenominator>7087.067745563172</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>5687</MatrixWidth>
            <MatrixHeight>4813</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>10</ows:Identifier>
            <ScaleDenominator>4724.711830375448</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>8530</MatrixWidth>
            <MatrixHeight>7219</MatrixHeight>
        </TileMatrix>
        <TileMatrix>
            <ows:Identifier>11</ows:Identifier>
            <ScaleDenominator>2362.355915187724</ScaleDenominator>
            <TopLeftCorner>5001000.0 -5172500.0</TopLeftCorner>
            <TileWidth>512</TileWidth>
            <TileHeight>512</TileHeight>
            <MatrixWidth>17060</MatrixWidth>
            <MatrixHeight>14437</MatrixHeight>
        </TileMatrix>
    </TileMatrixSet>
</Contents>
<ServiceMetadataURL xlink:href="https://gis.ktn.gv.at/OGD/rtc/default/ortho_1983_1999_epsg31258/WMTSCapabilities.xml"/>
</Capabilities>
`;